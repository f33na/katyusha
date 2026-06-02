import type { Work, WorkCategory, WorkCategorySlug } from "@/entities/work";
import { works } from "./works";
import { workCategories, categoryMap } from "./categories";

export { works } from "./works";
export { workCategories, categoryMap } from "./categories";

export const allWorks: Work[] = works;

export const allWorkSlugs: string[] = works.map((w) => w.slug);

export const getWorkBySlug = (slug: string): Work | undefined =>
    works.find((w) => w.slug === slug);

export const getCategory = (slug: WorkCategorySlug): WorkCategory =>
    categoryMap[slug];

export type PortfolioGroup = {
    category: WorkCategory;
    works: Work[];
};

/** Работы, сгруппированные по категориям (в порядке workCategories). */
export const portfolioGroups: PortfolioGroup[] = workCategories
    .map((category) => ({
        category,
        works: works.filter((w) => w.category === category.slug),
    }))
    .filter((group) => group.works.length > 0);

/** Похожие работы из той же категории (для блока «Другие работы»). */
export const getRelatedWorks = (slug: string, limit = 4): Work[] => {
    const current = getWorkBySlug(slug);
    if (!current) return [];
    return works
        .filter((w) => w.slug !== slug && w.category === current.category)
        .slice(0, limit);
};
