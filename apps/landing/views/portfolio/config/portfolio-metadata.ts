import type { Metadata } from "next";

export const portfolioMetadata: Metadata = {
    title: "Портфолио",
    description:
        "Портфолио студии Katyusha: веб-дизайн и интерфейсы, видео-эдиты и клипы, " +
        "2D-графика, обложки, постеры и леттеринг. Смотрите работы по направлениям.",
    keywords: [
        "портфолио",
        "портфолио студии дизайна",
        "веб-дизайн работы",
        "видео эдиты",
        "2D графика",
        "обложки постеры",
        "Katyusha портфолио",
    ],
    alternates: {
        canonical: "/portfolio",
    },
    openGraph: {
        title: "Портфолио | Katyusha",
        description:
            "Работы студии Katyusha: веб-дизайн, видео-эдиты и 2D-графика.",
        url: "/portfolio",
        type: "website",
    },
    twitter: {
        title: "Портфолио | Katyusha",
        description:
            "Работы студии Katyusha: веб-дизайн, видео-эдиты и 2D-графика.",
    },
};
