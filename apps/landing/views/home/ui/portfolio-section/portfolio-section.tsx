import { withId, WithId, WithTitle } from "@/shared/lib/arr";
import {
    cn,
    MotionExtraLargeHead,
    MotionSection,
    sectionInViewAnimation,
    SmallHead,
    Text,
    textInViewAnimation,
} from "@/shared/ui";
import { PortfolioWork } from "./portfolio-work";
import * as m from "motion/react-client";

export type PortfolioGroup = WithTitle<
    WithId<
        {
            year: string;
            description: string;
            works: WithTitle<
                WithId<
                    {
                        year: string;
                        description: string;
                        href: string;
                        image?: string;
                    }[]
                >
            >;
        }[]
    >
>[number];

const portfolioGroups = withId<Omit<PortfolioGroup, "id">>([
    {
        description: "эдитинг и клипмейкинг",
        title: "ВИДЕО",
        works: withId<Omit<PortfolioGroup["works"][number], "id">>([
            {
                description: "эдит",
                href: "https://www.instagram.com/p/C7RL53IoTV6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
                title: "“who want smoke??“ - Nardo Wick (quick)",
                year: "2024",
                image: "/images/who-want-smoke.webp",
            },
            {
                description: "эдит",
                href: "https://www.youtube.com/watch?v=wX3aPiVCr7s",
                title: "ALIVE – Playboi Carti & YoungBoy Never Broke Again",
                year: "2025",
                image: "/images/alive.webp",
            },
            {
                description: "эдит",
                href: "https://www.instagram.com/p/DKhgb03NVOH/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
                title: "MUNYUN (filler edit)",
                year: "2025",
                image: "/images/munyun.webp",
            },
            {
                description: "эдит",
                href: "https://www.youtube.com/watch?v=Td3DDxp7glE",
                title: "La collectionneuse.",
                year: "2024",
                image: "/images/la-collectionneuse.webp",
            },
            {
                description: "эдит",
                href: "https://www.youtube.com/watch?v=JHFfbRp45UI",
                title: "PAIDNFULL",
                year: "2025",
                image: "/images/paindfull.webp",
            },
            {
                description: "эдит",
                href: "https://www.youtube.com/watch?v=PoEu8NvToYM",
                title: "kick out",
                year: "2025",
                image: "/images/kick-out.webp",
            },
            {
                description: "эдит",
                href: "https://www.youtube.com/watch?v=j9lNCOU4n7g",
                title: "SAW X",
                year: "2025",
                image: "/images/saw-x.webp",
            },
            {
                description: "эдит",
                href: "https://www.instagram.com/p/DHGZ4ibt_Pr/?img_index=1",
                title: "glokiana 4k",
                year: "2025",
                image: "/images/glokiana.webp",
            },
        ]),
        year: "2023-2025",
    },
    {
        description: "постеры и обложки",
        title: "2Д",
        works: withId<Omit<PortfolioGroup["works"][number], "id">>([
            {
                description: "обложка",
                href: "https://ru.pinterest.com/pin/909093874779008253/",
                title: `"Overseas" gfx`,
                year: "2025",
                image: "/images/overseas.webp",
            },
            {
                description: "постер",
                href: "https://ru.pinterest.com/pin/909093874775853855/",
                title: "“yolotaro”",
                year: "2024",
                image: "/images/yolotaro.webp",
            },
            {
                description: "постер",
                href: "https://ru.pinterest.com/pin/909093874777145942/",
                title: "a font pack by GRICH14 “DAXURA“",
                year: "2024",
                image: "/images/font-daxura.webp",
            },
            {
                description: "обложка",
                href: "https://ru.pinterest.com/pin/909093874787899884/",
                title: "archetype cover design",
                year: "2025",
                image: "/images/archetype-design.webp",
            },
        ]),
        year: "2024-2025",
    },
    {
        description: "ждем обновления проектов",
        title: "ВЕБ ДИЗАЙН",
        works: withId<Omit<PortfolioGroup["works"][number], "id">>([
            {
                description: "???",
                href: "",
                title: "???",
                year: "???",
            },
            {
                description: "???",
                href: "",
                title: "???",
                year: "???",
            },
            {
                description: "???",
                href: "",
                title: "???",
                year: "???",
            },
            {
                description: "???",
                href: "",
                title: "???",
                year: "???",
            },
        ]),
        year: "2025",
    },
]);

export const PortfolioSection = () => {
    return (
        <MotionSection
            containerClassName="gap-7.5 sm:gap-20"
            id="portfolio"
            {...sectionInViewAnimation}
        >
            <MotionExtraLargeHead {...textInViewAnimation} tag="h2">
                PORTFOLIO
            </MotionExtraLargeHead>
            <ul className="border-sub border-y sm:border-y-2 py-2.5 sm:py-5 flex flex-col gap-10">
                {portfolioGroups.map(
                    ({ description, id, title, works, year }) => (
                        <m.li
                            key={id}
                            className={cn(
                                "flex flex-col gap-2.5 sm:gap-5",
                                id !== 0 &&
                                    "border-sub border-t sm:border-t-2 pt-2.5 sm:pt-5"
                            )}
                            {...sectionInViewAnimation}
                        >
                            <header className="flex">
                                <div className="flex-2 gap-4 sm:gap-4 flex items-end justify-between">
                                    <SmallHead className="shrink-0">
                                        {title}
                                    </SmallHead>
                                    <Text className="shrink-0">
                                        {description}
                                    </Text>
                                </div>
                                <SmallHead className="flex-3 text-end" tag="p">
                                    {year}
                                </SmallHead>
                            </header>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 gap-y-2.5 sm:gap-y-5">
                                {works.map(({ id, ...rest }) => (
                                    <PortfolioWork key={id} {...rest} />
                                ))}
                            </ul>
                        </m.li>
                    )
                )}
            </ul>
        </MotionSection>
    );
};

