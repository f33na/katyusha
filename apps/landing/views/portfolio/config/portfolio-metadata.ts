import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const portfolioMetadata: Metadata = buildPageMetadata({
    path: "/portfolio",
    title: "Портфолио: веб-дизайн, видео-эдиты и 2D-графика",
    description:
        "Портфолио студии Katyusha: сайты и интерфейсы, музыкальные видео-эдиты и клипы, обложки, постеры, леттеринг и шрифты. Каждую работу можно открыть отдельно.",
    socialTitle: "Портфолио",
    socialDescription:
        "Работы студии Katyusha: сайты, видео-эдиты, обложки, постеры и леттеринг.",
    keywords: ["портфолио студии дизайна", "веб-дизайн работы", "видео-эдиты", "дизайн обложек", "леттеринг"],
});
