"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ServicesCounter } from "@/features/services/ui/services-counter";
import { ServicesList } from "@/features/services/ui/services-list";
import type { DirectionMap } from "@/features/services/model/direction-map";
import type { Direction, DirectionSlug } from "@/entities/direction";
import {
    Text,
    cn,
    DURATION,
    EASE_OUT,
} from "@/shared/ui";
import { SectionHeading } from "../section-heading";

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
            <SectionHeading
                meta={
                    <div className="flex gap-4">
                    {directions.map((dir) => (
                        <button
                            key={dir.slug}
                            type="button"
                            aria-pressed={activeSlug === dir.slug}
                            onClick={() => setActiveSlug(dir.slug)}
                            className={cn(
                                "tap uppercase transition-colors duration-200 text-mb-big",
                                activeSlug === dir.slug
                                    ? "text-sub"
                                    : "text-hint hover:text-sub",
                            )}
                        >
                            {dir.label}
                        </button>
                    ))}
                    </div>
                }
            >
                УСЛУГИ
            </SectionHeading>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeSlug + "-meta"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                    className="flex items-center justify-between gap-4 -mt-2"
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
                    transition={{ duration: DURATION.base, ease: EASE_OUT }}
                >
                    <ServicesList services={services} />
                </motion.div>
            </AnimatePresence>
        </div>
    );
};
