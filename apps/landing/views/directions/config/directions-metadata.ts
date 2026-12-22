import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const directionsMetadata: Metadata = buildPageMetadata({
    path: "/directions",
    title: "Направления: дизайн и разработка под ключ",
    description:
        "Два направления студии Katyusha: дизайн и разработка. Веб-дизайн, 2D, VFX, сайты, CRM, Telegram-боты и сервисы на Rust — полный цикл от идеи до запуска.",
    socialTitle: "Направления",
    socialDescription:
        "Дизайн и разработка — полный цикл. Веб-дизайн, VFX, CRM, боты и сервисы на Rust.",
});
