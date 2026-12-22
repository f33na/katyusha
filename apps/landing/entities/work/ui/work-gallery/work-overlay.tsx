"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    AnimatePresence,
    motion,
    type PanInfo,
    useDragControls,
    useReducedMotion,
} from "motion/react";
import {
    DURATION,
    EASE_IN,
    EASE_OUT,
    LargeHead,
    Text,
    Tilt,
} from "@/shared/ui";
import type { Work } from "../../model/types";
import { externalSource } from "../../lib/external-source";

type WorkOverlayProps = {
    /** Выбранная работа или null, когда меню закрыто. */
    work: Work | null;
    /** Подпись категории для шапки меню. */
    categoryTitle?: string;
    onClose: () => void;
    /** Точка клика относительно центра окна: откуда разворачивается карточка. */
    origin: { x: number; y: number };
};

/** На десктопе — диалог по центру, на мобиле — выезжающий снизу drawer. */
const useIsDesktop = () => {
    const [isDesktop, setIsDesktop] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia("(min-width: 640px)").matches
    );
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 640px)");
        const onChange = () => setIsDesktop(mq.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    return isDesktop;
};

/**
 * Меню выбранной работы. Поведение и ощущение взяты из shadcn:
 * Dialog (radix) на широких экранах и Drawer (vaul) на узких,
 * собранные на motion: затемнение фона, плавный вход, свайп-закрытие.
 */
export const WorkOverlay = ({
    work,
    categoryTitle,
    onClose,
    origin,
}: WorkOverlayProps) => {
    const reduce = useReducedMotion();
    const isDesktop = useIsDesktop();
    const dragControls = useDragControls();

    // Esc закрывает меню, фон под меню не скроллится.
    useEffect(() => {
        if (!work) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [work, onClose]);

    const source = externalSource(work?.externalHref);

    const onDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.y > 120 || info.velocity.y > 500) onClose();
    };

    // Карточка разворачивается к зрителю со стороны нажатой плитки.
    const side = origin.x > 0 ? 1 : -1;
    const turned = isDesktop
        ? {
              opacity: 0,
              x: side * Math.min(Math.abs(origin.x) * 0.15, 48),
              y: Math.max(-24, Math.min(origin.y * 0.15, 24)),
              rotateY: side * -24,
              transformPerspective: 1200,
          }
        : { y: "100%" };
    const rest = isDesktop
        ? { opacity: 1, x: 0, y: 0, rotateY: 0, transformPerspective: 1200 }
        : { y: 0 };
    const enter = { duration: reduce ? 0 : DURATION.slow, ease: EASE_OUT };
    const leave = { duration: reduce ? 0 : DURATION.base, ease: EASE_IN };

    return (
        <AnimatePresence>
            {work && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : DURATION.base }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Работа: ${work.title}`}
                >
                    {/* Затемнение */}
                    <div className="absolute inset-0 bg-sub/75 backdrop-blur-[2px]" />

                    {/* Карточка-меню (Dialog / Drawer) */}
                    <motion.article
                        className="relative w-full sm:max-w-4xl"
                        initial={reduce ? false : turned}
                        animate={rest}
                        exit={{ ...turned, transition: leave }}
                        transition={enter}
                        drag={isDesktop || reduce ? false : "y"}
                        dragConstraints={{ top: 0, bottom: 0 }}
                        dragElastic={{ top: 0, bottom: 0.5 }}
                        // Тянем только за обложку: внутри прокручиваемой карточки браузер
                        // забирает вертикальный жест, а текст должен скроллиться.
                        dragControls={dragControls}
                        dragListener={false}
                        onDragEnd={onDragEnd}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Tilt max={2.5}>
                            <div className="relative bg-primary border-sub border-t-2 sm:border-2 grid grid-cols-1 sm:grid-cols-2 sm:items-stretch max-h-[92svh] sm:max-h-[85vh] overflow-y-auto overscroll-contain">
                                {/* Ручка drawer (только на мобиле) */}
                                <div
                                    onPointerDown={(e) => dragControls.start(e)}
                                    className="sm:hidden absolute top-0 inset-x-0 z-10 flex h-11 touch-none justify-center pt-2"
                                >
                                    <span className="h-1 w-10 rounded-full bg-primary/70 mix-blend-difference" />
                                </div>

                                {/* Кнопка закрытия */}
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Закрыть"
                                    className="absolute top-2.5 right-2.5 z-10 size-11 sm:size-9 flex center-gor bg-primary border-sub border text-sub leading-none hover:bg-sub hover:text-primary transition-colors duration-200"
                                >
                                    ✕
                                </button>

                                {/* Обложка */}
                                {work.cover && (
                                    <div
                                        onPointerDown={(e) => {
                                            if (!isDesktop) dragControls.start(e);
                                        }}
                                        className="relative max-sm:touch-none aspect-video sm:aspect-auto sm:min-h-104 border-sub border-b sm:border-b-0 sm:border-r overflow-hidden">
                                        <Image
                                            src={work.cover}
                                            alt={`${work.title}. ${work.kind}, ${work.year}`}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 512px"
                                            // Обложка отстаёт от наклона карточки: глубина без 3D-слоёв.
                                        className="object-cover scale-106 translate-x-[calc(var(--tilt-x,0)*-4px)] translate-y-[calc(var(--tilt-y,0)*4px)]"
                                        />
                                    </div>
                                )}

                                {/* Контент */}
                                <div className="flex flex-col gap-5 sm:gap-7.5 p-5 sm:p-10 sm:justify-center">
                                    <div className="flex items-center justify-between gap-4 pr-10 sm:pr-0">
                                        <Text className="text-hint text-mb-common sm:text-common">
                                            {categoryTitle ?? work.kind}
                                        </Text>
                                        <Text className="text-hint tabular-nums text-mb-common sm:text-common">
                                            {work.year}
                                        </Text>
                                    </div>

                                    <div className="flex flex-col gap-3 sm:gap-4">
                                        <LargeHead tag="h2" textSize="medium-head">
                                            {work.title}
                                        </LargeHead>
                                        <Text className="text-hint text-pretty">
                                            {work.summary}
                                        </Text>
                                    </div>

                                    <div className="flex flex-col gap-2.5 mt-1">
                                        <Link
                                            href={`/portfolio/${work.slug}`}
                                            className="group flex items-center justify-between gap-5 bg-sub text-primary px-5 py-4 sm:py-5 hover:bg-accent transition-colors duration-300"
                                        >
                                            <Text className="text-primary">
                                                {work.hasShowcase
                                                    ? "Открыть кейс"
                                                    : "Открыть работу"}
                                            </Text>
                                            <span
                                                aria-hidden
                                                className="text-mb-medium-head sm:text-medium-head leading-none"
                                            >
                                                →
                                            </span>
                                        </Link>

                                        {work.externalHref && source && (
                                            <Link
                                                href={work.externalHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex items-center justify-between gap-5 border-sub border px-5 py-4 sm:py-5 hover:bg-sub hover:text-primary transition-colors duration-300"
                                            >
                                                <Text className="group-hover:text-primary transition-colors duration-300">
                                                    {source.label}
                                                </Text>
                                                <span
                                                    aria-hidden
                                                    className="text-mb-medium-head sm:text-medium-head leading-none group-hover:text-primary transition-colors duration-300"
                                                >
                                                    ↗
                                                </span>
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Tilt>
                    </motion.article>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
