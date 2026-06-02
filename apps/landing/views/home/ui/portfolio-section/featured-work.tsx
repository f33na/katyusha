"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "motion/react";
import { ExtraLargeHead, SmallHead, Text } from "@/shared/ui";
import type { Work } from "@/entities/work";

type FeaturedWorkProps = {
    work: Work;
    /** Подпись над заголовком, напр. «ГЛАВНАЯ РАБОТА». */
    eyebrow?: string;
};

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-15%" },
};

/**
 * Баннер главной работы во всю ширину: обложка с параллаксом,
 * крупный заголовок и переход на кейс. Хардкод выбирается секцией.
 */
export const FeaturedWork = ({
    work,
    eyebrow = "ГЛАВНАЯ РАБОТА",
}: FeaturedWorkProps) => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLAnchorElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(
        scrollYProgress,
        [0, 1],
        reduce ? ["0%", "0%"] : ["-8%", "8%"]
    );

    const href = `/portfolio/${work.slug}`;

    return (
        <Link
            ref={ref}
            href={href}
            aria-label={`Открыть работу: ${work.title}`}
            className="group relative block w-full h-[82svh] min-h-120 sm:max-h-200 overflow-hidden border-sub border-y sm:border-y-2 focus-visible:outline-2"
        >
            {/* Обложка с параллаксом */}
            {work.cover && (
                <motion.div
                    className="absolute inset-x-0 -inset-y-[8%] will-change-transform"
                    style={{ y }}
                >
                    <Image
                        src={work.cover}
                        alt={`${work.title}. ${work.kind}, ${work.year}`}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                </motion.div>
            )}

            {/* Скрим для читаемости текста снизу */}
            <div className="absolute inset-0 bg-gradient-to-t from-sub/80 via-sub/20 to-sub/10" />

            {/* Контент */}
            <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-12.5">
                <div className="flex items-start justify-between gap-4">
                    <motion.div {...reveal} transition={{ duration: 0.6 }}>
                        <SmallHead
                            tag="p"
                            textSize="common"
                            className="text-primary/90"
                        >
                            {eyebrow}
                        </SmallHead>
                    </motion.div>
                    <motion.span
                        {...reveal}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-primary text-mb-common sm:text-common shrink-0"
                    >
                        {work.year}
                    </motion.span>
                </div>

                <div className="flex flex-col gap-4 sm:gap-7.5 max-w-4xl">
                    <motion.div {...reveal} transition={{ duration: 0.7 }}>
                        <ExtraLargeHead
                            tag="h3"
                            className="text-primary text-balance"
                        >
                            {work.title}
                        </ExtraLargeHead>
                    </motion.div>
                    <motion.div
                        {...reveal}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-end sm:justify-between"
                    >
                        <Text className="text-primary/85 max-w-xl text-pretty">
                            {work.summary}
                        </Text>
                        <span className="flex items-center gap-2 text-primary shrink-0 text-mb-small-head sm:text-small-head leading-none -tracking-[5%]">
                            <span className="group-hover:underline">
                                {work.hasShowcase
                                    ? "СМОТРЕТЬ КЕЙС"
                                    : "СМОТРЕТЬ РАБОТУ"}
                            </span>
                            <span
                                aria-hidden
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </span>
                    </motion.div>
                </div>
            </div>
        </Link>
    );
};
