import type { MetadataRoute } from "next";
import { THEME_COLOR } from "../entrypoint/root-metadata";

export const manifest = (): MetadataRoute.Manifest => ({
    name: "Katyusha — студия дизайна и разработки",
    short_name: "Katyusha",
    description:
        "Студия веб-дизайна, брендинга и разработки из Магнитогорска. Сайты, айдентика, VFX, CRM и Telegram-боты.",
    lang: "ru",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    categories: ["design", "business"],
    icons: [
        { src: "/icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
        { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
});
