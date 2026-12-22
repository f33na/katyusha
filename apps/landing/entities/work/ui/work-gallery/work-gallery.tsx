"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import type { Work } from "../../model/types";
import { WorkCard } from "../work-card";
import {
    CircularGallery,
    type CircularGalleryHandle,
    type GalleryItem,
} from "./circular-gallery";
import { WorkOverlay } from "./work-overlay";

type WorkGalleryProps = {
    works: Work[];
    /** Подпись категории для меню работы. */
    categoryTitle?: string;
};

const shortLabel = (work: Work): string =>
    work.title.length > 26 ? `${work.title.slice(0, 25).trimEnd()}…` : work.title;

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
 * Витрина работ категории: WebGL-карусель с переходом в меню работы.
 * До гидрации и при reduced-motion / отсутствии WebGL показывает
 * обычную сетку карточек: тот же контент, доступный и индексируемый.
 */
export const WorkGallery = ({ works, categoryTitle }: WorkGalleryProps) => {
    const reduce = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    const [webgl, setWebgl] = useState(false);
    const [selected, setSelected] = useState<Work | null>(null);
    const galleryRef = useRef<CircularGalleryHandle>(null);
    // Где нажали: лента отдаёт только индекс, а диалогу нужна и точка.
    const tapRef = useRef({ x: 0, y: 0 });
    const [origin, setOrigin] = useState({ x: 0, y: 0 });

    useEffect(() => {
        setMounted(true);
        setWebgl(supportsWebGL());
    }, []);

    // Работы с обложкой попадают в карусель (изображение — её материал).
    const galleryWorks = useMemo(() => works.filter((w) => w.cover), [works]);
    const items = useMemo<GalleryItem[]>(
        () =>
            galleryWorks.map((w) => ({
                image: w.cover as string,
                text: shortLabel(w),
            })),
        [galleryWorks]
    );

    // Пока открыто меню работы, тап по карусели не выбирает новую.
    useEffect(() => {
        galleryRef.current?.setEnabled(!selected);
    }, [selected]);

    const useCanvas = mounted && webgl && !reduce && galleryWorks.length > 0;

    if (!useCanvas) {
        return (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 gap-y-2.5 sm:gap-y-5">
                {works.map((work) => (
                    <li key={work.slug}>
                        <WorkCard work={work} />
                    </li>
                ))}
            </ul>
        );
    }

    return (
        <div
            className="flex flex-col gap-2.5"
            onPointerUpCapture={(e) => {
                tapRef.current = {
                    x: e.clientX - window.innerWidth / 2,
                    y: e.clientY - window.innerHeight / 2,
                };
            }}
        >
            {/* Доступная и индексируемая навигация под WebGL-каруселью. */}
            <ul className="sr-only">
                {works.map((work) => (
                    <li key={work.slug}>
                        <Link href={`/portfolio/${work.slug}`}>{work.title}</Link>
                    </li>
                ))}
            </ul>

            <CircularGallery
                ref={galleryRef}
                items={items}
                onSelect={(index) => {
                    setOrigin(tapRef.current);
                    setSelected(galleryWorks[index] ?? null);
                }}
                className="h-[58svh] min-h-90 sm:h-[60svh] sm:max-h-160 w-full touch-pan-y"
            />

            <WorkOverlay
                work={selected}
                origin={origin}
                categoryTitle={categoryTitle}
                onClose={() => setSelected(null)}
            />
        </div>
    );
};
