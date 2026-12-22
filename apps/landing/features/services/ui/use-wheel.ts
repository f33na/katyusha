"use client";

import { useRef, useState } from "react";
import {
    useAnimationFrame,
    useReducedMotion,
    useScroll,
    useVelocity,
} from "motion/react";

/** Высота строки на лицевой стороне барабана, px. */
const ROW = 76;
/** Угол между соседними строками, град. */
const STEP_DEG = 18;
const RADIUS = ROW / Math.sin((STEP_DEG * Math.PI) / 180);
// Барабан стоит на строке, а не ползёт: так её успевают прочитать.
const REST_SEC = 2.8;
/** Ниже этой скорости инерция кончилась — доводим до строки. */
const SETTLED_SPIN = 0.4;
const SPIN_DECAY = 5;
const SCROLL_BOOST = 0.004;
const SWITCH_IMPULSE = 14;
const DRAG_THRESHOLD = 6;

const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Вращение барабана: дрейф, инерция от скролла страницы, драг, шаг к строке. */
export const useWheel = (size: number) => {
    const reduce = useReducedMotion();
    const [center, setCenter] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    const pos = useRef(0);
    const spin = useRef(0);
    const rested = useRef(0);
    const target = useRef<number | null>(null);
    const paused = useRef(false);
    const drag = useRef<{ y: number; pos: number } | null>(null);
    // Клик, которым закончился драг, не считается выбором услуги.
    const dragged = useRef(false);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);

    useAnimationFrame((_, delta) => {
        // На телефоне барабан скрыт (display:none) — не считаем кадры впустую.
        if (!rootRef.current || rootRef.current.offsetParent === null) return;
        const dt = Math.min(delta, 64) / 1000;

        const free = !drag.current && !reduce;
        if (free) {
            spin.current += scrollVelocity.get() * dt * SCROLL_BOOST;
            spin.current *= Math.exp(-SPIN_DECAY * dt);
        }

        if (target.current !== null) {
            rested.current = 0;
            const rest = target.current - pos.current;
            pos.current += reduce ? rest : rest * Math.min(1, dt * 7);
            if (Math.abs(target.current - pos.current) < 0.005) {
                pos.current = target.current;
                target.current = null;
            }
        } else if (free && Math.abs(spin.current) > SETTLED_SPIN) {
            rested.current = 0;
            pos.current += spin.current * dt;
        } else if (!drag.current) {
            const nearest = Math.round(pos.current);
            if (Math.abs(nearest - pos.current) > 0.005) {
                target.current = nearest;
            } else if (!paused.current && !reduce) {
                rested.current += dt;
                if (rested.current > REST_SEC) target.current = nearest + 1;
            }
        }

        for (let i = 0; i < size; i++) {
            const el = itemRefs.current[i];
            if (!el) continue;
            const offset = mod(i - pos.current + size / 2, size) - size / 2;
            // Дальше четырёх строк — обратная сторона барабана.
            const opacity = Math.max(0, 1 - Math.abs(offset) * 0.24);
            const angle = (offset * STEP_DEG * Math.PI) / 180;
            const y = RADIUS * Math.sin(angle);
            const z = RADIUS * (Math.cos(angle) - 1);
            el.style.opacity = String(opacity);
            el.style.visibility = opacity > 0 ? "visible" : "hidden";
            el.style.transform = `translate3d(0, calc(${y}px - 50%), ${z}px) rotateX(${-offset * STEP_DEG}deg)`;
        }
        setCenter(mod(Math.round(pos.current), size));
    });

    return {
        center: mod(center, size || 1),
        rootRef,
        itemRefs,
        dragged,
        step(rows: number) {
            target.current = Math.round(target.current ?? pos.current) + rows;
        },
        restart() {
            pos.current = 0;
            target.current = null;
            spin.current = reduce ? 0 : SWITCH_IMPULSE;
        },
        setPaused(value: boolean) {
            paused.current = value;
        },
        dragStart(y: number) {
            drag.current = { y, pos: pos.current };
            dragged.current = false;
        },
        /** Возвращает true в момент, когда жест стал драгом. */
        dragMove(y: number): boolean {
            const state = drag.current;
            if (!state) return false;
            const dy = y - state.y;
            const started = !dragged.current && Math.abs(dy) > DRAG_THRESHOLD;
            if (started) dragged.current = true;
            if (dragged.current) {
                target.current = null;
                pos.current = state.pos - dy / ROW;
            }
            return started;
        },
        dragEnd() {
            drag.current = null;
        },
    };
};
