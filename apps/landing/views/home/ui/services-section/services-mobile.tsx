"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ServicesCounter } from "@/features/services/ui/services-counter";
import { ServicesList } from "@/features/services/ui/services-list";
import type { DirectionMap } from "@/features/services/model/direction-map";
import type { Direction, DirectionSlug } from "@/entities/direction";
import {
    MotionExtraLargeHead,
    Text,
    cn,
    textInViewAnimation,
} from "@/shared/ui";

type ServicesMobileProps = {
    directions: Direction[];
    directionMap: DirectionMap;
};

/** Телефон: переключатель направлений + таблица услуг. */
export const ServicesMobile = ({
    directions,
    directionMap,
}: ServicesMobileProps) => {
    const [activeSlug, setActiveSlug] = useState<DirectionSlug>(
        directions[0]?.slug,
    );
    const { direction, services } =
        directionMap[activeSlug] ?? Object.values(directionMap)[0];

    return (
        <div className="flex flex-col gap-5 sm:hidden">
            <div className="flex items-end justify-between gap-4">
                <MotionExtraLargeHead tag="h2" {...textInViewAnimation}>
                    УСЛУГИ
                </MotionExtraLargeHead>
                <div className="flex gap-4 pb-1 shrink-0">
                    {directions.map((dir) => (
                        <button
                            key={dir.slug}
                            onClick={() => setActiveSlug(dir.slug)}
                            className={cn(
                                "uppercase transition-colors duration-200 text-mb-big",
                                activeSlug === dir.slug
                                    ? "text-main"
                                    : "text-hint hover:text-main",
                            )}
                        >
                            {dir.label}
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeSlug + "-meta"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-between -mt-2"
                >
                    <Text className="text-hint">{direction.description}</Text>
                    <ServicesCounter
                        services={services}
                        className="text-mb-medium-head shrink-0"
                    />
                </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeSlug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                >
                    <ServicesList services={services} />
                </motion.div>
            </AnimatePresence>
        </div>
    );
};
