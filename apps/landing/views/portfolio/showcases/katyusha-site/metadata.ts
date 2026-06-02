import type { Metadata } from "next";

export const katyushaSiteMetadata: Metadata = {
    title: "Сайт студии Katyusha: кейс",
    description:
        "Кейс сайта студии Katyusha: чёрное на off-white, View Transitions и Lenis, " +
        "FSD-архитектура на Next.js 16 и React 19. Сам сайт и есть главный аргумент студии.",
    keywords: [
        "кейс сайта",
        "веб-дизайн кейс",
        "Next.js лендинг",
        "View Transitions",
        "FSD архитектура",
        "Katyusha сайт",
    ],
    alternates: { canonical: "/portfolio/katyusha-site" },
    openGraph: {
        title: "Сайт студии Katyusha: кейс | Katyusha",
        description:
            "Чёрное на off-white, View Transitions, Lenis и FSD на Next.js. Разбор главного кейса студии.",
        url: "/portfolio/katyusha-site",
        type: "article",
        images: [{ url: "/images/katyusha-book.webp" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Сайт студии Katyusha: кейс",
        description:
            "Чёрное на off-white, View Transitions, Lenis и FSD на Next.js.",
        images: [{ url: "/images/katyusha-book.webp" }],
    },
};
