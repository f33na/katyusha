"use client";

import type { ReactNode } from "react";
import {
    motion,
    type MotionStyle,
    type MotionValue,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "motion/react";
import { cn } from "@katyusha/ui";
import { SPRING_FOLLOW } from "./motion";

type TiltProps = {
    children: ReactNode;
    className?: string;
    /** Наклон у края блока, град. */
    max?: number;
};

/**
 * Наклон за курсором — тот же объём, что у ленты работ, для плоских блоков.
 * Только мышь и только без prefers-reduced-motion.
 */
export const Tilt = ({ children, className, max = 6 }: TiltProps) => {
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(x, SPRING_FOLLOW);
    const rotateY = useSpring(y, SPRING_FOLLOW);

    // --tilt-x/y в градусах: на них вешается параллакс внутри карточки.
    const style: MotionStyle & Record<`--${string}`, MotionValue<number>> = {
        rotateX,
        rotateY,
        "--tilt-x": rotateY,
        "--tilt-y": rotateX,
    };

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div
            className={cn("group/tilt perspective-[900px]", className)}
            onPointerMove={(e) => {
                if (reduce || e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                x.set((0.5 - (e.clientY - box.top) / box.height) * max * 2);
                y.set(((e.clientX - box.left) / box.width - 0.5) * max * 2);
            }}
            onPointerLeave={reset}
        >
            <motion.div
                style={style}
                className="h-full transform-3d motion-safe:group-hover/tilt:will-change-transform"
            >
                {children}
            </motion.div>
        </div>
    );
};
