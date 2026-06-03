import type { Work, WorkCategory, WorkCategorySlug } from "@/entities/work";
import { workCategories, categoryMap } from "./categories";
import { getWorks } from "../api/content";

export { works } from "./works";
export { workCategories, categoryMap } from "./categories";
export { getWorks } from "../api/content";

export const getCategory = (slug: WorkCategorySlug): WorkCategory =>
  categoryMap[slug];

export type PortfolioGroup = {
  category: WorkCategory;
  works: Work[];
};

/** Все работы (CRM или статический фолбэк). */
export const getAllWorks = (): Promise<Work[]> => getWorks();

export const getAllWorkSlugs = async (): Promise<string[]> =>
  (await getWorks()).map((w) => w.slug);

export const findWork = async (slug: string): Promise<Work | undefined> =>
  (await getWorks()).find((w) => w.slug === slug);

/** Работы, сгруппированные по категориям (в порядке workCategories). */
export const getPortfolioGroups = async (): Promise<PortfolioGroup[]> => {
  const all = await getWorks();
  return workCategories
    .map((category) => ({
      category,
      works: all.filter((w) => w.category === category.slug),
    }))
    .filter((group) => group.works.length > 0);
};

/** Похожие работы из той же категории (для блока «Другие работы»). */
export const getRelatedWorks = async (
  slug: string,
  limit = 4,
): Promise<Work[]> => {
  const all = await getWorks();
  const current = all.find((w) => w.slug === slug);
  if (!current) return [];
  return all
    .filter((w) => w.slug !== slug && w.category === current.category)
    .slice(0, limit);
};
