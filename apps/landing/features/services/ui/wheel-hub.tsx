import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { cn, Text } from "@/shared/ui";
import { priceLabel } from "../model/price-label";
import { ServicesCounter } from "./services-counter";

type WheelHubProps = {
    directions: Direction[];
    activeSlug: DirectionSlug;
    services: Service[];
    current?: Service;
    onDirection: (slug: DirectionSlug) => void;
    onOpen: (service: Service) => void;
};

/** Ступица колеса: направление, счётчик и категория центральной строки. */
export const WheelHub = ({
    directions,
    activeSlug,
    services,
    current,
    onDirection,
    onOpen,
}: WheelHubProps) => (
    <div className="pointer-events-none absolute left-(--wheel-r) top-1/2 size-[calc(2*var(--wheel-r)-24px)] -translate-1/2 rounded-full border-2 border-sub">
        {/* метка на ободе смотрит на читаемую строку */}
        <span
            aria-hidden
            className="absolute -right-2 top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-sub"
        />
        <div className="flex h-full flex-col items-center justify-center gap-1 text-center lg:gap-3">
            <div className="pointer-events-auto flex gap-4">
                {directions.map((dir) => (
                    <button
                        key={dir.slug}
                        type="button"
                        aria-pressed={dir.slug === activeSlug}
                        onClick={() => onDirection(dir.slug)}
                        className={cn(
                            "border-b-2 pb-1 text-mb-common uppercase transition-colors duration-200 lg:text-common",
                            dir.slug === activeSlug
                                ? "border-sub text-sub"
                                : "border-transparent text-hint hover:text-sub",
                        )}
                    >
                        {dir.label}
                    </button>
                ))}
            </div>
            <ServicesCounter
                services={services}
                className="text-[calc(var(--wheel-r)*0.68)] leading-none tabular-nums"
            />
            {current && (
                <button
                    type="button"
                    onClick={() => onOpen(current)}
                    className="group pointer-events-auto flex flex-col items-center gap-1"
                >
                    <Text tag="p" className="text-hint">
                        {current.title} · {priceLabel(current)}
                    </Text>
                    <Text className="group-hover:underline">
                        Состав и цены →
                    </Text>
                </button>
            )}
        </div>
    </div>
);
