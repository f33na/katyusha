import type { Metadata } from "next";
import type { Work } from "@/entities/work";
import { categoryMap } from "@/features/portfolio";
import { buildPageMetadata } from "@/shared/lib/seo";

const sentence = (text: string) => text.trim().replace(/[.\s]+$/, "") + ".";

/**
 * Metadata of the base work template. Custom showcase pages declare their own
 * metadata in the registry. The preview image comes from
 * app/(public)/portfolio/[slug]/opengraph-image.tsx, which uses the work cover.
 */
export const buildWorkMetadata = (work: Work): Metadata => {
    const category = categoryMap[work.category];
    return buildPageMetadata({
        path: `/portfolio/${work.slug}`,
        type: "article",
        title: `${work.title}: ${work.kind}, ${work.year}`,
        description: `${sentence(work.summary)} ${category.title.toLowerCase()}, ${work.year}. Работа студии Katyusha из Магнитогорска.`,
        socialTitle: work.title,
        socialDescription: work.summary,
        keywords: [work.title, category.title, work.kind, "Katyusha", "портфолио"],
    });
};
