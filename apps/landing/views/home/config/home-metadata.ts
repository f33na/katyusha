import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const homeMetadata: Metadata = buildPageMetadata({
    path: "/",
    title: "Katyusha — студия веб-дизайна и разработки в Магнитогорске",
    description:
        "Katyusha — студия веб-дизайна, брендинга и разработки из Магнитогорска. Делаем сайты, айдентику, VFX, CRM и Telegram-ботов. Работаем по всему миру.",
    absoluteTitle: true,
    // A page openGraph object hides the root opengraph-image file, so name it here.
    images: [
        {
            url: "/opengraph-image",
            width: 1200,
            height: 630,
            alt: "Katyusha — студия веб-дизайна и разработки из Магнитогорска",
        },
    ],
    socialDescription:
        "Сайты, айдентика, VFX, CRM и Telegram-боты. Студия из Магнитогорска, работаем по всему миру.",
});
