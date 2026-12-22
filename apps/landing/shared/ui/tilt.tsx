"use client";

import type { ReactNode } from "react";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "motion/react";
import { cn } from "@katyusha/ui";

type TiltProps = {
    children: ReactNode;
    className?: string;
    /** Наклон у края блока, град. */
    max?: number;
};

const SPRING = { stiffness: 180, damping: 22 };

/**
 * Наклон за курсором — тот же объём, что у ленты работ, для плоских блоков.
 * Только мышь и только без prefers-reduced-motion.
 */
export const Tilt = ({ children, className, max = 6 }: TiltProps) => {
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(x, SPRING);
    const rotateY = useSpring(y, SPRING);

    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div
            className={cn("perspective-[900px]", className)}
            onPointerMove={(e) => {
                if (reduce || e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                x.set((0.5 - (e.clientY - box.top) / box.height) * max * 2);
                y.set(((e.clientX - box.left) / box.width - 0.5) * max * 2);
            }}
            onPointerLeave={reset}
        >
            <motion.div
                style={{ rotateX, rotateY }}
                className="h-full transform-3d"
            >
                {children}
            </motion.div>
        </div>
    );
};
