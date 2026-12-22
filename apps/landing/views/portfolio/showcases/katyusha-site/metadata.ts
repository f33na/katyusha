import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

// The preview image comes from app/(public)/portfolio/[slug]/opengraph-image.tsx.
export const katyushaSiteMetadata: Metadata = buildPageMetadata({
    path: "/portfolio/katyusha-site",
    type: "article",
    title: "Кейс: сайт студии Katyusha на Next.js и React",
    description:
        "Кейс сайта студии Katyusha: чёрное на off-white, View Transitions и Lenis, " +
        "FSD-архитектура на Next.js 16 и React 19. Сам сайт — главный аргумент студии.",
    socialTitle: "Сайт студии Katyusha: кейс",
    socialDescription:
        "Чёрное на off-white, View Transitions, Lenis и FSD на Next.js. Разбор главного кейса студии.",
    keywords: ["кейс сайта", "веб-дизайн кейс", "Next.js лендинг", "View Transitions", "FSD архитектура"],
});
