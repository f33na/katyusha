import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-client";
import {
    MotionSectionWithoutContainer,
    reveal,
    revealItem,
    Tilt,
} from "@/shared/ui";

export const OrderSection = () => {
    return (
        <MotionSectionWithoutContainer
            className="mx-auto max-w-480 flex-col lg:flex-row lg:items-center"
            {...reveal}
        >
            {/* Книга уходит за левый край; текст стоит рядом и на неё не заезжает */}
            <m.div
                {...revealItem}
                className="min-w-0 overflow-hidden lg:basis-[60%]"
            >
                <Tilt max={5}>
                    <Image
                        src="/images/katyusha-book.webp"
                        alt="Раскрытая чёрная книга с надписью katyusha"
                        priority
                        width={2453}
                        height={1653}
                        sizes="(min-width: 1024px) 75vw, 120vw"
                        className="w-[120%] max-w-none -translate-x-[15%]"
                    />
                </Tilt>
            </m.div>
            <div className="flex min-w-0 flex-col gap-6 px-3 sm:gap-10 sm:px-12.5 lg:basis-[40%] lg:pl-0">
                <m.h2
                    className="text-[clamp(32px,3.6vw,75px)] font-normal leading-tight -tracking-[4%]"
                    {...revealItem}
                >
                    НАЧНЕМ РАБОТУ НАД ВАШИМ ПРОЕКТОМ
                </m.h2>
                <m.div {...revealItem}>
                    <Link
                        href="/order"
                        target="_blank"
                        rel="opener"
                        id="order"
                        className="group flex items-center justify-between gap-4 border-2 border-sub bg-sub px-5 py-4 text-mb-big text-primary transition-colors duration-300 hover:bg-primary hover:text-sub sm:px-8 sm:py-6 sm:text-small-head"
                    >
                        ЗАКАЗАТЬ ДИЗАЙН
                        <span
                            aria-hidden
                            className="transition-transform duration-300 motion-safe:group-hover:translate-x-2"
                        >
                            →
                        </span>
                    </Link>
                </m.div>
            </div>
        </MotionSectionWithoutContainer>
    );
};
