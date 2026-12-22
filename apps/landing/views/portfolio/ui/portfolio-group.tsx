import * as m from "motion/react-client";
import { SmallHead, Text, sectionInViewAnimation } from "@/shared/ui";
import { WorkCard, type WorkCategory, type Work } from "@/entities/work";

type PortfolioGroupBlockProps = {
    category: WorkCategory;
    works: Work[];
    withTopBorder: boolean;
    /** How many first covers of this group load eagerly (the first screen) */
    priorityCount?: number;
};

export const PortfolioGroupBlock = ({
    category,
    works,
    withTopBorder,
    priorityCount = 0,
}: PortfolioGroupBlockProps) => {
    return (
        <m.li
            className={
                "flex flex-col gap-2.5 sm:gap-5" +
                (withTopBorder ? " border-sub border-t sm:border-t-2 pt-2.5 sm:pt-5" : "")
            }
            {...sectionInViewAnimation}
        >
            <header className="flex">
                <div className="flex-2 gap-4 flex items-end justify-between">
                    <SmallHead tag="h2" className="shrink-0">
                        {category.title}
                    </SmallHead>
                    <Text className="shrink-0 text-hint">{category.label}</Text>
                </div>
                <SmallHead className="flex-3 text-end tabular-nums" tag="p">
                    {category.years}
                </SmallHead>
            </header>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 gap-y-2.5 sm:gap-y-5">
                {works.map((work, index) => (
                    <li key={work.slug}>
                        <WorkCard work={work} priority={index < priorityCount} />
                    </li>
                ))}
            </ul>
        </m.li>
    );
};
