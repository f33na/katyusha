import type { Work } from "@/entities/work";
import { categoryMap } from "@/features/portfolio";
import { SITE_LANGUAGE, absoluteUrl } from "@/shared/config";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID, breadcrumbList } from "@/shared/lib/seo";

const PORTFOLIO_CRUMB = { name: "Портфолио", path: "/portfolio" };
const workPath = (slug: string) => `/portfolio/${slug}`;

/** JSON-LD for /portfolio: CollectionPage + ItemList + breadcrumbs. */
export const PortfolioListSchema = ({ works }: { works: Work[] }) => (
    <JsonLd
        data={{
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "CollectionPage",
                    "@id": `${absoluteUrl("/portfolio")}#page`,
                    url: absoluteUrl("/portfolio"),
                    name: "Портфолио студии Katyusha",
                    description:
                        "Работы студии Katyusha: веб-дизайн, видео-эдиты и 2D-графика.",
                    inLanguage: SITE_LANGUAGE,
                    isPartOf: { "@id": WEBSITE_ID },
                    mainEntity: {
                        "@type": "ItemList",
                        numberOfItems: works.length,
                        itemListElement: works.map((work, index) => ({
                            "@type": "ListItem",
                            position: index + 1,
                            url: absoluteUrl(workPath(work.slug)),
                            name: work.title,
                        })),
                    },
                },
                breadcrumbList([PORTFOLIO_CRUMB]),
            ],
        }}
    />
);

const schemaType = (work: Work): string => {
    // The video lives on YouTube or Instagram and is not embedded on our page,
    // so VideoObject would be wrong here: CreativeWork + sameAs instead.
    if (work.category === "graphic") return "VisualArtwork";
    return "CreativeWork";
};

/** JSON-LD for a work page: CreativeWork + breadcrumbs. */
export const WorkSchema = ({ work }: { work: Work }) => {
    const url = absoluteUrl(workPath(work.slug));
    const images = [work.cover, ...(work.gallery ?? [])]
        .filter((src): src is string => Boolean(src))
        .map(absoluteUrl);
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": schemaType(work),
                        "@id": `${url}#work`,
                        name: work.title,
                        url,
                        description: work.summary,
                        genre: categoryMap[work.category].title,
                        dateCreated: work.year,
                        inLanguage: SITE_LANGUAGE,
                        creator: { "@id": ORGANIZATION_ID },
                        publisher: { "@id": ORGANIZATION_ID },
                        isPartOf: { "@id": WEBSITE_ID },
                        ...(images.length > 0 && { image: images, thumbnailUrl: images[0] }),
                        ...(work.externalHref && { sameAs: work.externalHref }),
                    },
                    breadcrumbList([
                        PORTFOLIO_CRUMB,
                        { name: work.title, path: workPath(work.slug) },
                    ]),
                ],
            }}
        />
    );
};
