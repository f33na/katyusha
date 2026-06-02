import type { Metadata } from "next";
import type { Work } from "@/entities/work";
import { categoryMap } from "@/features/portfolio";

/**
 * Строит метаданные базового шаблона работы. Самописные showcase-страницы
 * объявляют собственные метаданные в registry и сюда не попадают.
 */
export const buildWorkMetadata = (work: Work): Metadata => {
    const category = categoryMap[work.category];
    const canonical = `/portfolio/${work.slug}`;
    const title = work.title;
    const description = `${work.summary} ${category.title} · ${work.year}. Работа студии Katyusha.`;
    const ogImage = work.cover ? [{ url: work.cover }] : undefined;

    return {
        title,
        description,
        keywords: [
            work.title,
            category.title,
            work.kind,
            "Katyusha",
            "портфолио",
        ],
        alternates: { canonical },
        openGraph: {
            title: `${title} | Katyusha`,
            description: work.summary,
            url: canonical,
            type: "article",
            images: ogImage,
        },
        twitter: {
            card: ogImage ? "summary_large_image" : "summary",
            title: `${title} | Katyusha`,
            description: work.summary,
            images: ogImage,
        },
    };
};
