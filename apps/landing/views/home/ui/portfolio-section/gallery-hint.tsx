"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Text } from "@/shared/ui";

const supportsWebGL = (): boolean => {
    try {
        const gl = document.createElement("canvas").getContext("webgl");
        // The probe context counts against the browser's small context limit
        // until it is collected, so give it back at once.
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
        return Boolean(gl);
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
