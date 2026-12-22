import type { MetadataRoute } from "next";
import type { Work } from "@/entities/work";
import { getAllWorks } from "@/features/portfolio";
import { SITE_URL, absoluteUrl } from "@/shared/config";

// The content has no edit dates yet, so every entry carries the build date:
// a new deploy is the moment the published content can change.
const BUILT_AT = new Date();

type Entry = MetadataRoute.Sitemap[number];

const page = (
    path: string,
    priority: number,
    extra: Partial<Entry> = {},
): Entry => ({
    url: path === "/" ? SITE_URL : absoluteUrl(path),
    lastModified: BUILT_AT,
    changeFrequency: "monthly",
    priority,
    ...extra,
});

/** Cover first, then the gallery: Google reads them as the page images. */
const workImages = (work: Work): string[] =>
    [work.cover, ...(work.gallery ?? [])]
        .filter((src): src is string => Boolean(src))
        .map(absoluteUrl);

export const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
    const works = await getAllWorks();
    const covers = works.flatMap((work) => (work.cover ? [absoluteUrl(work.cover)] : []));

    return [
        page("/", 1, {
            changeFrequency: "weekly",
            images: [absoluteUrl("/video/hero-poster.jpg"), absoluteUrl("/images/katyusha-book.webp")],
        }),
        page("/directions", 0.9),
        page("/directions/design", 0.9),
        page("/directions/development", 0.9),
        page("/portfolio", 0.9, { changeFrequency: "weekly", images: covers }),
        ...works.map((work) =>
            page(`/portfolio/${work.slug}`, work.hasShowcase ? 0.8 : 0.7, {
                images: workImages(work),
            }),
        ),
        page("/about", 0.7),
        page("/order", 0.6),
    ];
};
