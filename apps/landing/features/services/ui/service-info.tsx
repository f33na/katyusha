"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";
import {
    BigText,
    cn,
    LargeHead,
    SmallHead,
    Text,
    Tilt,
} from "@/shared/ui";
import { priceLabel } from "../model/price-label";
import { ServiceCost } from "./service-cost";

// Анимации INFO-бокса: контейнер въезжает и каскадом проявляет содержимое.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
// Карточка поворачивается к зрителю от колеса и так же уходит обратно.
const TURNED = { opacity: 0, x: -72, rotateY: -38, transformPerspective: 1200 };
const infoBox = {
    hidden: TURNED,
    show: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        transformPerspective: 1200,
        transition: {
            duration: 0.6,
            ease: EASE_OUT,
            staggerChildren: 0.06,
            delayChildren: 0.18,
        },
    },
    exit: {
        ...TURNED,
        transition: { duration: 0.28, ease: [0.4, 0, 1, 1] as const },
    },
};
const infoItem = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};
const infoList = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

type ServiceInfoProps = {
    service: Service;
    direction: Direction;
    onClose: () => void;
};

/** Карточка категории: состав услуг, цены и переход к заказу. */
export const ServiceInfo = ({
    service,
    direction,
    onClose,
}: ServiceInfoProps) => (
    <motion.div
        variants={infoBox}
        initial="hidden"
        animate="show"
        exit="exit"
        style={{ originX: 0 }}
        className="absolute inset-y-0 right-0 z-20 flex w-full max-w-[520px] items-center"
    >
        <Tilt max={3} className="w-full">
            <div className="flex max-h-[clamp(560px,78vh,760px)] flex-col gap-4 overflow-y-auto border border-sub bg-primary p-5 sm:gap-6 sm:border-2 sm:p-8">
                <motion.div
                    variants={infoItem}
                    className="flex items-start justify-between gap-4"
                >
                    <SmallHead className="uppercase text-hint">
                        {direction.label}
                    </SmallHead>
                    <button
                        type="button"
                        // Фокус уходит в карточку: барабан под ней выключен (inert).
                        autoFocus
                        onClick={onClose}
                        aria-label="Закрыть"
                        className="text-hint transition-all duration-300 hover:text-sub hover:rotate-90 text-mb-medium-head sm:text-medium-head leading-none"
                    >
                        ✕
                    </button>
                </motion.div>

                <motion.div variants={infoItem}>
                    <LargeHead tag="h3">{service.title}</LargeHead>
                </motion.div>
                <motion.div variants={infoItem}>
                    <Text className="text-hint max-w-md">
                        {direction.description}
                    </Text>
                </motion.div>

                <motion.ul
                    variants={infoList}
                    className="border-sub border-y sm:border-y-2 flex flex-col"
                >
                    {service.subs.map(({ id, title, cost }, i) => (
                        <motion.li
                            key={id}
                            variants={infoItem}
                            className={cn(
                                "flex items-center justify-between gap-4 py-1.5 sm:py-2.5",
                                i !== 0 && "border-sub border-t sm:border-t-2",
                            )}
                        >
                            <BigText className="leading-none">{title}</BigText>
                            {typeof cost !== "undefined" && (
                                <ServiceCost
                                    className="shrink-0 leading-none text-mb-big sm:text-big text-hint"
                                    amount={cost}
                                />
                            )}
                        </motion.li>
                    ))}
                </motion.ul>

                <motion.div
                    variants={infoItem}
                    className="flex items-end justify-between gap-4"
                >
                    <div className="flex flex-col gap-1">
                        <Text className="uppercase text-hint">ценник</Text>
                        <SmallHead>{priceLabel(service)}</SmallHead>
                    </div>
                    <Link
                        href="/order"
                        target="_blank"
                        rel="opener"
                        className="hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
                    >
                        ЗАКАЗАТЬ →
                    </Link>
                </motion.div>
            </div>
        </Tilt>
    </motion.div>
);
