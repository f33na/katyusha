"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
    cancelFrame,
    frame,
    type FrameData,
    useInView,
    useReducedMotion,
    useScroll,
    useVelocity,
} from "motion/react";
import { SPRING_STEP } from "@/shared/ui";

/** Сколько px вертикального драга проворачивают колесо на одну строку. */
const ROW = 72;
/** Угол между соседними лучами: постоянный, чтобы строки не налезали. */
const STEP_DEG = 14;
// Колесо стоит на строке, а не ползёт: так её успевают прочитать.
const REST_SEC = 2.4;
/** Ниже этой скорости инерция кончилась — доводим до строки. */
const SETTLED_SPIN = 0.4;
const SPIN_DECAY = 5;
const SCROLL_BOOST = 0.004;
const SWITCH_IMPULSE = 14;
const DRAG_THRESHOLD = 6;

const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Вращение колеса: ход по строкам, инерция от скролла страницы, драг, шаг к строке. */
export const useWheel = (size: number) => {
    const reduce = useReducedMotion();
    const [center, setCenter] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    const pos = useRef(0);
    const spin = useRef(0);
    const rested = useRef(0);
    const target = useRef<number | null>(null);
    const velocity = useRef(0);
    // Что уже нарисовано: в покое стили не переписываются.
    const painted = useRef("");
    const paused = useRef(false);
    const drag = useRef<{ y: number; pos: number } | null>(null);
    // Клик, которым закончился драг, не считается выбором услуги.
    const dragged = useRef(false);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    // Скрытое на телефоне (display:none) колесо тоже «вне экрана».
    // Запас, чтобы строки были нарисованы до появления.
    const inView = useInView(rootRef, { margin: "200px 0px" });

    const tick = useEffectEvent(({ delta }: FrameData) => {
        const dt = Math.min(delta, 32) / 1000;

        const free = !drag.current && !reduce;
        if (free) {
            spin.current += scrollVelocity.get() * dt * SCROLL_BOOST;
            spin.current *= Math.exp(-SPIN_DECAY * dt);
        }

        if (target.current !== null) {
            rested.current = 0;
            const rest = target.current - pos.current;
            velocity.current +=
                (rest * SPRING_STEP.stiffness -
                    velocity.current * SPRING_STEP.damping) *
                dt;
            pos.current += reduce ? rest : velocity.current * dt;
            if (
                Math.abs(target.current - pos.current) < 0.002 &&
                Math.abs(velocity.current) < 0.02
            ) {
                pos.current = target.current;
                velocity.current = 0;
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

        const moving = target.current !== null || drag.current !== null;
        const key = `${pos.current}:${size}:${moving}`;
        if (key === painted.current) return;
        painted.current = key;

        for (let i = 0; i < size; i++) {
            const el = itemRefs.current[i];
            if (!el) continue;
            const offset = mod(i - pos.current + size / 2, size) - size / 2;
            // Дальше четырёх строк луч уходит за видимую дугу.
            const distance = Math.min(Math.abs(offset), 4);
            const opacity = Math.max(0, 1 - distance * 0.25);
            // Центральная строка крупнее соседних: видно, что сейчас читается.
            const scale = 1 - Math.min(distance, 1) * 0.16 - distance * 0.02;
            el.style.willChange = moving ? "transform, opacity" : "auto";
            el.style.opacity = String(opacity);
            el.style.visibility = opacity > 0 ? "visible" : "hidden";
            el.style.transform = `rotate(${offset * STEP_DEG}deg) translateX(var(--wheel-r)) scale(${scale})`;
        }
        setCenter(mod(Math.round(pos.current), size));
    });

    // Вне экрана кадровый цикл снят совсем, а не выходит рано.
    useEffect(() => {
        if (!inView) return;
        const loop = (data: FrameData) => tick(data);
        frame.update(loop, true);
        return () => cancelFrame(loop);
    }, [inView]);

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
            velocity.current = 0;
            painted.current = "";
            target.current = null;
            spin.current = reduce ? 0 : SWITCH_IMPULSE;
        },
        setPaused(value: boolean) {
            paused.current = value;
        },
        dragStart(y: number) {
            drag.current = { y, pos: pos.current };
            velocity.current = 0;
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
