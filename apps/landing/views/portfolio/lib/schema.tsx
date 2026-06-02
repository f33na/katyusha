import type { Work } from "@/entities/work";
import { categoryMap } from "@/features/portfolio";
import { SITE_NAME, SITE_URL, absolute, workUrl } from "./site";

const jsonLd = (data: object) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
);

const breadcrumbs = (
    items: { name: string; url: string }[]
): object => ({
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
    })),
});

/** JSON-LD для страницы-списка /portfolio: CollectionPage + ItemList + хлебные крошки. */
export const PortfolioListSchema = ({ works }: { works: Work[] }) => {
    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": `${SITE_URL}/portfolio#page`,
                url: `${SITE_URL}/portfolio`,
                name: `Портфолио | ${SITE_NAME}`,
                description:
                    "Работы студии Katyusha: веб-дизайн, видео-эдиты и 2D-графика.",
                isPartOf: { "@id": `${SITE_URL}#website` },
            },
            {
                "@type": "ItemList",
                "@id": `${SITE_URL}/portfolio#works`,
                numberOfItems: works.length,
                itemListElement: works.map((work, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    url: workUrl(work.slug),
                    name: work.title,
                })),
            },
            breadcrumbs([
                { name: "Главная", url: SITE_URL },
                { name: "Портфолио", url: `${SITE_URL}/portfolio` },
            ]),
        ],
    };
    return jsonLd(data);
};

const schemaType = (work: Work): string => {
    // Видео живёт на YouTube/Instagram, а не встроено на нашей странице,
    // поэтому VideoObject здесь некорректен — используем CreativeWork + sameAs.
    if (work.category === "graphic") return "VisualArtwork";
    return "CreativeWork";
};

/** JSON-LD для детальной страницы работы: CreativeWork/VideoObject + хлебные крошки. */
export const WorkSchema = ({ work }: { work: Work }) => {
    const category = categoryMap[work.category];
    const creativeWork: Record<string, unknown> = {
        "@type": schemaType(work),
        "@id": `${workUrl(work.slug)}#work`,
        name: work.title,
        url: workUrl(work.slug),
        description: work.summary,
        genre: category.title,
        dateCreated: work.year,
        inLanguage: "ru",
        creator: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
        },
    };

    if (work.cover) {
        creativeWork.image = absolute(work.cover);
    }
    if (work.externalHref) {
        creativeWork.sameAs = work.externalHref;
    }

    const data = {
        "@context": "https://schema.org",
        "@graph": [
            creativeWork,
            breadcrumbs([
                { name: "Главная", url: SITE_URL },
                { name: "Портфолио", url: `${SITE_URL}/portfolio` },
                { name: work.title, url: workUrl(work.slug) },
            ]),
        ],
    };
    return jsonLd(data);
};
