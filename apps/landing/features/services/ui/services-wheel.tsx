"use client";

import type { Service, ServiceSub } from "@/entities/service";
import type { useWheel } from "./use-wheel";

export type WheelItem = { sub: ServiceSub; service: Service };

type ServicesWheelProps = {
    items: WheelItem[];
    wheel: ReturnType<typeof useWheel>;
    onSelect: (service: Service) => void;
};

/** Барабан услуг: строки на цилиндре, читается та, что в окне по центру. */
export const ServicesWheel = ({
    items,
    wheel,
    onSelect,
}: ServicesWheelProps) => {
    const { rootRef, itemRefs, center, dragged } = wheel;
    const move = (rows: number) => {
        wheel.step(rows);
        const next = (center + rows + items.length) % items.length;
        itemRefs.current[next]
            ?.querySelector("button")
            ?.focus({ preventScroll: true });
    };

    return (
        <div
            ref={rootRef}
            onPointerEnter={(e) =>
                e.pointerType === "mouse" && wheel.setPaused(true)
            }
            onPointerLeave={() => wheel.setPaused(false)}
            onFocus={() => wheel.setPaused(true)}
            onBlur={() => wheel.setPaused(false)}
            onPointerDown={(e) => wheel.dragStart(e.clientY)}
            // Захват только после порога: иначе click уйдёт с кнопки на контейнер.
            onPointerMove={(e) => {
                if (wheel.dragMove(e.clientY))
                    e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={wheel.dragEnd}
            onPointerCancel={wheel.dragEnd}
            onKeyDown={(e) => {
                if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
            }}
            className="relative h-full min-w-0 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        >
            {/* окно чтения: две линейки вокруг центральной строки */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-1/2 h-19 -translate-y-1/2 border-y-2 border-sub"
            />
            <ul
                aria-label="Услуги направления, стрелки вверх и вниз листают"
                className="absolute inset-0 perspective-[1200px]"
            >
                {items.map(({ sub, service }, i) => (
                    <li
                        key={`${service.id}-${sub.id}`}
                        ref={(el) => {
                            itemRefs.current[i] = el;
                        }}
                        className="absolute inset-x-0 top-1/2 opacity-0"
                    >
                        <button
                            type="button"
                            tabIndex={i === center ? 0 : -1}
                            onClick={() => {
                                if (!dragged.current) onSelect(service);
                            }}
                            className="block max-w-full py-1 pl-4 text-left text-[clamp(22px,2.8vw,52px)] font-black uppercase leading-none -tracking-[3%] text-sub decoration-4 underline-offset-4 hover:underline"
                        >
                            {sub.title}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
