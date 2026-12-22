import type { Metadata } from "next";
import { SITE_LOCALE, SITE_NAME } from "@/shared/config";

type OgImage = { url: string; width?: number; height?: number; alt?: string };

type PageMetadataInput = {
    /** Path from the site root, e.g. `/portfolio`. The canonical URL and og:url use it. */
    path: string;
    /** The page part of <title>; the root template adds ` | Katyusha`. */
    title: string;
    /** Use `title` as the whole <title>, without the root template (the home page). */
    absoluteTitle?: boolean;
    description: string;
    /** A shorter title for link previews; `title` by default. */
    socialTitle?: string;
    /** A shorter description for link previews; `description` by default. */
    socialDescription?: string;
    type?: "website" | "article";
    /**
     * Explicit preview images. Leave it empty when the route has an
     * `opengraph-image` file: Next adds that file to both og:image and twitter:image.
     */
    images?: OgImage[];
    keywords?: string[];
};

/**
 * Next merges metadata shallowly: a page `openGraph` object replaces the root one
 * as a whole. This helper repeats the shared fields (locale, site name, card type),
 * so every route gets a complete preview.
 */
export const buildPageMetadata = ({
    path,
    title,
    absoluteTitle = false,
    description,
    socialTitle,
    socialDescription,
    type = "website",
    images,
    keywords,
}: PageMetadataInput): Metadata => {
    const previewTitle = absoluteTitle
        ? (socialTitle ?? title)
        : `${socialTitle ?? title} | ${SITE_NAME}`;
    const previewDescription = socialDescription ?? description;
    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        keywords,
        alternates: { canonical: path },
        openGraph: {
            type,
            locale: SITE_LOCALE,
            siteName: SITE_NAME,
            url: path,
            title: previewTitle,
            description: previewDescription,
            ...(images && { images }),
        },
        twitter: {
            card: "summary_large_image",
            title: previewTitle,
            description: previewDescription,
            ...(images && { images }),
        },
    };
};

/** For service and test pages: keep them out of the index, but let crawlers follow links. */
export const noIndexMetadata: Metadata = {
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};
