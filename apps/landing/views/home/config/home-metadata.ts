import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const homeMetadata: Metadata = buildPageMetadata({
    path: "/",
    title: "Katyusha — студия веб-дизайна и разработки в Магнитогорске",
    description:
        "Katyusha — студия веб-дизайна, брендинга и разработки из Магнитогорска. Делаем сайты, айдентику, VFX, CRM и Telegram-ботов. Работаем по всему миру.",
    absoluteTitle: true,
    socialDescription:
        "Сайты, айдентика, VFX, CRM и Telegram-боты. Студия из Магнитогорска, работаем по всему миру.",
});
