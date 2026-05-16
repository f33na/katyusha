import { paiTitled, withId, WithId, WithTitle } from "@/shared/lib/arr";
import {
    BigText,
    cn,
    MediumHead,
    MotionExtraLargeHead,
    MotionSection,
    sectionInViewAnimation,
    textInViewAnimation,
} from "@/shared/ui";
import { ServicesCounter } from "./services-counter";
import { ServiceCost } from "./service-cost";
import * as m from "motion/react-client";

export type Service = WithTitle<
    WithId<{ subs: WithTitle<WithId<{ cost?: number }[]>> }[]>
>[number];

const services: Service[] = withId([
    {
        title: "ВЕБ-ДИЗАЙН",
        subs: paiTitled([
            "ux / ui дизайн",
            "дизайн страниц сайта",
            "адаптация под все устройства",
            "верстка и разработка (frontend)",
            "запуск сайта",
        ]),
    },
    {
        title: "2Д ДИЗАЙН",
        subs: withId([
            { title: "графика для соц сетей", cost: 50 },
            { title: "обложки, постеры, баннеры", cost: 100 },
            { title: "айдентика и визуальные элементы бренда", cost: 200 },
            { title: "типографический/символьный логотип", cost: 100 },
            { title: "леттеринг и кастомные шрифты", cost: 150 },
        ]),
    },
    {
        title: "VFX",
        subs: withId([
            { title: "музыкальные эдиты и клипы", cost: 250 },
            { title: "промо и reels", cost: 100 },
            { title: "экспериментальные видео форматы" },
            { title: "color correction & color grading", cost: 100 },
            { title: "саунд дизайн", cost: 100 },
        ]),
    },
]);

export const ServicesSection = () => {
    return (
        <MotionSection
            containerClassName="gap-7.5 sm:gap-20"
            id="services"
            {...sectionInViewAnimation}
        >
            <MotionExtraLargeHead
                tag="h2"
                className="flex justify-between"
                {...textInViewAnimation}
            >
                УСЛУГИ
                <ServicesCounter services={services} />
            </MotionExtraLargeHead>
            <ul className="border-sub border-y sm:border-y-2 flex flex-col">
                {services.map(({ subs, title, id }) => (
                    <li
                        key={id}
                        className={cn(
                            "flex py-2 sm:py-4",
                            id !== 0 && "border-sub border-t sm:border-t-2"
                        )}
                    >
                        <MediumHead className="basis-2/5 sm:basis-1/2">
                            {title}
                        </MediumHead>
                        <ul className="flex flex-col basis-3/5 sm:basis-1/2">
                            {subs.map(({ id, title, cost }) => (
                                <m.li
                                    className={cn(
                                        "py-2 sm:py-4",
                                        id !== 0
                                            ? "border-sub border-t sm:border-t-2"
                                            : "pt-0 sm:pt-0",
                                        subs.length === id + 1 && "pb-0 sm:pb-0"
                                    )}
                                    key={id}
                                >
                                    <m.div className="flex items-center justify-between ">
                                        <BigText className="leading-none">
                                            {title}
                                        </BigText>
                                        {typeof cost !== "undefined" && (
                                            <ServiceCost
                                                className="leading-none text-mb-big sm:text-big  text-hint shrink-0"
                                                amount={cost}
                                            />
                                        )}
                                    </m.div>
                                </m.li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </MotionSection>
    );
};

