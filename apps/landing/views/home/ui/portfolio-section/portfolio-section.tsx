import Link from "next/link";
import * as m from "motion/react-client";
import {
    MotionExtraLargeHead,
    SectionContainer,
    SmallHead,
    Text,
    sectionInViewAnimation,
    textInViewAnimation,
} from "@/shared/ui";
import { findWork, getPortfolioGroups } from "@/features/portfolio";
import { WorkGallery } from "@/entities/work";
import { FeaturedWork } from "./featured-work";
import { GalleryHint } from "./gallery-hint";

/** Работа-витрина для большого баннера (хардкод: сайт студии). */
const FEATURED_SLUG = "katyusha-site";

export const PortfolioSection = async () => {
    const [featured, allGroups] = await Promise.all([
        findWork(FEATURED_SLUG),
        getPortfolioGroups(),
    ]);

    // Из каруселей убираем главную работу и пустые после этого группы.
    const groups = allGroups
        .map((group) => ({
            ...group,
            works: group.works.filter((w) => w.slug !== FEATURED_SLUG),
        }))
        .filter((group) => group.works.length > 0);

    return (
        <m.section
            id="portfolio"
            className="flex flex-col w-full gap-7.5 sm:gap-15"
            {...sectionInViewAnimation}
        >
            <SectionContainer>
                <div className="flex items-end justify-between gap-4">
                    <MotionExtraLargeHead {...textInViewAnimation} tag="h2">
                        PORTFOLIO
                    </MotionExtraLargeHead>
                    <Link
                        href="/portfolio"
                        className="text-hint hover:underline shrink-0 text-mb-common sm:text-common pb-1 sm:pb-3"
                    >
                        смотреть всё →
                    </Link>
                </div>
            </SectionContainer>

            {/* Главная работа: баннер во всю ширину */}
            {featured && <FeaturedWork work={featured} />}

            {/* Карусели по направлениям */}
            <SectionContainer className="gap-12.5 sm:gap-24">
                <GalleryHint />

                {groups.map(({ category, works }) => (
                    <m.div
                        key={category.slug}
                        className="flex flex-col gap-4 sm:gap-7.5"
                        {...sectionInViewAnimation}
                    >
                        <header className="flex items-end gap-4">
                            <div className="flex-2 gap-4 flex items-end justify-between">
                                <SmallHead className="shrink-0">
                                    {category.title}
                                </SmallHead>
                                <Text className="shrink-0 text-hint">
                                    {category.label}
                                </Text>
                            </div>
                            <SmallHead
                                className="flex-3 text-end tabular-nums"
                                tag="p"
                            >
                                {category.years}
                            </SmallHead>
                        </header>
                        <WorkGallery
                            works={works}
                            categoryTitle={category.title}
                        />
                    </m.div>
                ))}
            </SectionContainer>
        </m.section>
    );
};
