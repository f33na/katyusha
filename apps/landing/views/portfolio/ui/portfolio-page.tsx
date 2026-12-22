import Link from "next/link";
import { Page } from "@/widgets/page";
import {
    LargeHead,
    MotionExtraLargeHead,
    Section,
    Text,
    textInViewAnimation,
} from "@/shared/ui";
import { getAllWorks, getPortfolioGroups } from "@/features/portfolio";
import { PortfolioGroupBlock } from "./portfolio-group";
import { PortfolioListSchema } from "../lib/schema";

// The first group can hold one work: the LCP cover is then in the next group,
// so the eager covers are counted across the groups, not within the first one.
const FIRST_SCREEN_COVERS = 4;
const worksBefore = (groups: { works: unknown[] }[], index: number): number =>
    groups.slice(0, index).reduce((sum, group) => sum + group.works.length, 0);

export const PortfolioPage = async () => {
    const [allWorks, portfolioGroups] = await Promise.all([
        getAllWorks(),
        getPortfolioGroups(),
    ]);

    return (
        <Page className="gap-15 sm:gap-40 pb-20">
            <PortfolioListSchema works={allWorks} />

            <Section containerClassName="pt-32 sm:pt-40 gap-7.5 sm:gap-20">
                <div className="flex flex-col gap-4 sm:gap-7.5">
                    <div className="flex items-start justify-between gap-4">
                        <MotionExtraLargeHead tag="h1" {...textInViewAnimation}>
                            ПОРТФОЛИО
                        </MotionExtraLargeHead>
                        <Text className="text-hint tabular-nums shrink-0 pt-1 sm:pt-3">
                            {allWorks.length} работ
                        </Text>
                    </div>
                    <Text className="text-hint max-w-xl">
                        Что мы делаем, видно по работам, а не по обещаниям.
                        Веб-дизайн и интерфейсы, видео-эдиты и клипы, 2D-графика
                        и леттеринг. Каждую работу можно открыть отдельно.
                    </Text>
                </div>

                <ul className="border-sub border-y sm:border-y-2 py-2.5 sm:py-5 flex flex-col gap-10">
                    {portfolioGroups.map((group, index) => (
                        <PortfolioGroupBlock
                            key={group.category.slug}
                            category={group.category}
                            works={group.works}
                            withTopBorder={index !== 0}
                            priorityCount={Math.max(
                                0,
                                FIRST_SCREEN_COVERS - worksBefore(portfolioGroups, index),
                            )}
                        />
                    ))}
                </ul>

                <div className="pt-10 sm:pt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <LargeHead tag="p">
                        ХОТИТЕ
                        <br />
                        ТАК ЖЕ?
                    </LargeHead>
                    <Link
                        href="/order"
                        className="hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
                    >
                        ЗАКАЗАТЬ →
                    </Link>
                </div>
            </Section>
        </Page>
    );
};
