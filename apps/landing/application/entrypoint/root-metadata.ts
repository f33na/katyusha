import type { Metadata, Viewport } from "next";
import {
    SITE_LOCALE,
    SITE_NAME,
    SITE_URL,
    SITE_VERIFICATION,
} from "@/shared/config";

const DEFAULT_TITLE = "Katyusha — студия веб-дизайна и разработки в Магнитогорске";
const DEFAULT_DESCRIPTION =
    "Katyusha — студия веб-дизайна, брендинга и разработки из Магнитогорска. " +
    "Делаем сайты, айдентику, VFX, CRM и Telegram-ботов. Работаем по всему миру.";

/** The off-white page background (--color-primary); the browser UI blends into it. */
export const THEME_COLOR = "#f7f7f5";

export const rootViewport: Viewport = {
    themeColor: THEME_COLOR,
    colorScheme: "light",
};

export const rootMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,

    title: {
        default: DEFAULT_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    authors: [{ name: "Katyusha Studio", url: SITE_URL }],
    creator: "Katyusha Studio",
    publisher: "Katyusha Studio",
    category: "design",
    formatDetection: { telephone: false, email: false, address: false },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
        },
    },

    openGraph: {
        type: "website",
        locale: SITE_LOCALE,
        url: "/",
        siteName: SITE_NAME,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },

    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },

    verification: {
        google: SITE_VERIFICATION.google,
        yandex: SITE_VERIFICATION.yandex,
    },

    // Founded in Magnitogorsk; works across Russia and worldwide.
    other: {
        "geo.region": "RU-CHE",
        "geo.placename": "Магнитогорск",
        "geo.position": "53.42;59.00",
        ICBM: "53.42, 59.00",
    },
};
