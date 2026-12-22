import { SITE_URL, absoluteUrl } from "@/shared/config";

export type Crumb = { name: string; path: string };

/** schema.org BreadcrumbList; the home page is always the first item. */
export const breadcrumbList = (crumbs: Crumb[]): Record<string, unknown> => ({
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Главная", path: "/" }, ...crumbs].map(
        (crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: crumb.path === "/" ? SITE_URL : absoluteUrl(crumb.path),
        }),
    ),
});

/** Stable node ids, so pages can point at the organization and the site. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
