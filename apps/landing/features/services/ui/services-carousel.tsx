"use client";

// Десктопная композиция услуг: слева — направление, счётчик и то, что сейчас
// в окне барабана; справа — сам барабан. Счётчик считает ровно те строки,
// что крутятся справа.

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { cn, SmallHead, Text } from "@/shared/ui";
import { buildDirectionMap } from "../model/direction-map";
import { priceLabel } from "../model/price-label";
import { ServiceInfo } from "./service-info";
import { ServicesCounter } from "./services-counter";
import { ServicesWheel } from "./services-wheel";
import { useWheel } from "./use-wheel";

type ServicesCarouselProps = {
    directions: Direction[];
    services: Service[];
};

export const ServicesCarousel = ({
    directions,
    services: allServices,
}: ServicesCarouselProps) => {
    const directionMap = buildDirectionMap(directions, allServices);
    const [activeSlug, setActiveSlug] = useState<DirectionSlug>(
        directions.find((d) => d.slug === "development")?.slug ??
            directions[0]?.slug,
    );
    const [selected, setSelected] = useState<Service | null>(null);
    const { direction, services } =
        directionMap[activeSlug] ?? Object.values(directionMap)[0];
    const items = services.flatMap((service) =>
        service.subs.map((sub) => ({ sub, service })),
    );
    const wheel = useWheel(items.length);
    const current = items[wheel.center]?.service;

    return (
        <MotionConfig reducedMotion="user">
            <div
                onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
                className="relative grid h-[clamp(560px,82vh,720px)] grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-8 lg:gap-16"
            >
                <div className="flex min-w-0 flex-col justify-between gap-6">
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {directions.map((dir) => (
                            <button
                                key={dir.slug}
                                type="button"
                                aria-pressed={dir.slug === activeSlug}
                                onClick={() => {
                                    setActiveSlug(dir.slug);
                                    setSelected(null);
                                    wheel.restart();
                                }}
                                className={cn(
                                    "border-b-2 pb-1 text-common uppercase transition-colors duration-200",
                                    dir.slug === activeSlug
                                        ? "border-sub text-sub"
                                        : "border-transparent text-hint hover:text-sub",
                                )}
                            >
                                {dir.label}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-col gap-4">
                        <ServicesCounter
                            services={services}
                            className="text-[clamp(80px,11vw,200px)] leading-none tabular-nums"
                        />
                        <Text className="max-w-sm text-hint">
                            {direction.description}
                        </Text>
                    </div>
                    {current && (
                        <button
                            type="button"
                            onClick={() => setSelected(current)}
                            className="group flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-sub pt-3 text-left"
                        >
                            <SmallHead tag="p">{current.title}</SmallHead>
                            <Text className="text-hint">
                                {priceLabel(current)}
                            </Text>
                            <Text className="w-full group-hover:underline">
                                Состав и цены →
                            </Text>
                        </button>
                    )}
                </div>

                <div
                    inert={selected !== null}
                    className={cn(
                        "min-w-0 transition-opacity duration-300",
                        selected && "opacity-10",
                    )}
                >
                    <ServicesWheel
                        items={items}
                        wheel={wheel}
                        onSelect={setSelected}
                    />
                </div>

                <AnimatePresence mode="wait">
                    {selected && (
                        <ServiceInfo
                            key={selected.id}
                            service={selected}
                            direction={direction}
                            onClose={() => setSelected(null)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </MotionConfig>
    );
};
