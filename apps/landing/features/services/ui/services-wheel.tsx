"use client";

import type { Service, ServiceSub } from "@/entities/service";
import type { useWheel } from "./use-wheel";

export type WheelItem = { sub: ServiceSub; service: Service };

type ServicesWheelProps = {
    items: WheelItem[];
    wheel: ReturnType<typeof useWheel>;
    onSelect: (service: Service) => void;
};

/** Веер услуг вокруг счётчика: читается строка на горизонтальном луче. */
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
            // Маска длинная и мягкая: лучи растворяются до края, а не режутся.
            className="absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing mask-[linear-gradient(to_bottom,transparent_4%,black_34%,black_66%,transparent_96%)]"
        >
            <ul
                aria-label="Услуги направления, стрелки вверх и вниз листают"
                className="absolute left-(--wheel-r) top-1/2"
            >
                {items.map(({ sub, service }, i) => (
                    <li
                        key={`${service.id}-${sub.id}`}
                        ref={(el) => {
                            itemRefs.current[i] = el;
                        }}
                        className="absolute left-0 top-0 h-0 w-0 origin-top-left opacity-0"
                    >
                        <button
                            type="button"
                            tabIndex={i === center ? 0 : -1}
                            onClick={() => {
                                if (!dragged.current) onSelect(service);
                            }}
                            className="absolute left-0 top-0 w-max max-w-[calc(100cqw-2*var(--wheel-r))] -translate-y-1/2 text-balance text-left text-[clamp(14px,calc((100cqw-2*var(--wheel-r))/21.5),58px)] font-black uppercase leading-none -tracking-[3%] text-sub decoration-4 underline-offset-4 hover:underline"
                        >
                            {sub.title}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
