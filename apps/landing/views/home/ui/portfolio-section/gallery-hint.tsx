"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Text } from "@/shared/ui";

const supportsWebGL = (): boolean => {
    try {
        const canvas = document.createElement("canvas");
        return Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext("webgl") ||
                    canvas.getContext("experimental-webgl"))
        );
    } catch {
        return false;
    }
};

/**
 * Подсказка к каруселям. Видна только когда работает WebGL-лента,
 * чтобы не вводить в заблуждение при фолбэке на сетку карточек.
 */
export const GalleryHint = () => {
    const reduce = useReducedMotion();
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (!reduce && supportsWebGL()) setShow(true);
    }, [reduce]);

    if (!show) return null;

    return (
        <Text className="text-hint text-mb-common sm:text-common select-none">
            Перетащите ленту работ, нажмите на любую, чтобы открыть.
        </Text>
    );
};
