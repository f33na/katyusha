import { Metadata } from "next";

const SITE_URL = "https://katyusha.com";
const SITE_NAME = "Katyusha";
const DEFAULT_TITLE = "Katyusha — студия дизайна и разработки";
const DEFAULT_DESCRIPTION =
    "Katyusha — студия веб-дизайна, брендинга и разработки из Магнитогорска. " +
    "Создаём бренды, сайты, VFX, CRM-системы и Telegram-боты. Работаем worldwide.";

export const rootMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),

    title: {
        default: DEFAULT_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: [
        "студия дизайна",
        "веб-дизайн",
        "разработка сайтов",
        "брендинг",
        "VFX",
        "графический дизайн",
        "CRM разработка",
        "Telegram бот",
        "студия дизайна Россия",
        "веб-студия",
        "дизайн студия Магнитогорск",
        "разработка сайтов Россия",
        "katyusha",
        "web design studio Russia",
    ],
    authors: [{ name: "Katyusha Studio", url: SITE_URL }],
    creator: "Katyusha Studio",
    publisher: "Katyusha Studio",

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
        locale: "ru_RU",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },

    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },

    alternates: {
        canonical: SITE_URL,
    },

    // Geo-теги: основана в Магнитогорске, работает по всей России и worldwide
    other: {
        "geo.region": "RU-CHE",
        "geo.placename": "Магнитогорск",
        "geo.position": "53.42;59.00",
        ICBM: "53.42, 59.00",
    },
};

