"use client";

// Десктопная композиция услуг: колесо строк вокруг счётчика. Счётчик считает
// ровно те строки, что крутятся по кругу.

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { cn } from "@/shared/ui";
import { buildDirectionMap } from "../model/direction-map";
import { ServiceInfo } from "./service-info";
import { ServicesWheel } from "./services-wheel";
import { useWheel } from "./use-wheel";
import { WheelHub } from "./wheel-hub";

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
            <div className="@container">
                <div
                    onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
                    className="relative h-[clamp(560px,78vh,760px)] [--wheel-r:clamp(180px,17cqw,320px)]"
                >
                    <div
                        inert={selected !== null}
                        className={cn(
                            "absolute inset-0 transition-opacity duration-300 ease-expo motion-reduce:transition-none",
                            selected && "opacity-10",
                        )}
                    >
                        <ServicesWheel
                            items={items}
                            wheel={wheel}
                            onSelect={setSelected}
                        />
                        <WheelHub
                            directions={directions}
                            activeSlug={activeSlug}
                            services={services}
                            current={current}
                            onOpen={setSelected}
                            onDirection={(slug) => {
                                setActiveSlug(slug);
                                wheel.restart();
                            }}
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
            </div>
        </MotionConfig>
    );
};
