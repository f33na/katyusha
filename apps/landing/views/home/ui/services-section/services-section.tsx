"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    allDirections,
    directionMap,
    ServicesCarousel,
    ServicesList,
    ServicesCounter,
} from "@/features/services";
import type { DirectionSlug } from "@/entities/direction";
import {
    MotionExtraLargeHead,
    MotionSection,
    Text,
    cn,
    sectionInViewAnimation,
    textInViewAnimation,
} from "@/shared/ui";

export const ServicesSection = () => {
    const [activeSlug, setActiveSlug] = useState<DirectionSlug>("design");
    const { direction, services } = directionMap[activeSlug];

    return (
        <MotionSection
            containerClassName="gap-5 sm:gap-10"
            id="services"
            {...sectionInViewAnimation}
        >
            {/* Телефон: переключатель направлений + таблица услуг */}
            <div className="flex flex-col gap-5 sm:hidden">
                <div className="flex items-end justify-between gap-4">
                    <MotionExtraLargeHead tag="h2" {...textInViewAnimation}>
                        УСЛУГИ
                    </MotionExtraLargeHead>
                    <div className="flex gap-4 pb-1 shrink-0">
                        {allDirections.map((dir) => (
                            <button
                                key={dir.slug}
                                onClick={() => setActiveSlug(dir.slug)}
                                className={cn(
                                    "uppercase transition-colors duration-200 text-mb-big",
                                    activeSlug === dir.slug
                                        ? "text-main"
                                        : "text-hint hover:text-main"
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

            {/* Десктоп: круговой веер услуг */}
            <div className="hidden sm:block">
                <h2 className="sr-only">Услуги</h2>
                <ServicesCarousel />
            </div>
        </MotionSection>
    );
};
