import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const developmentMetadata: Metadata = buildPageMetadata({
    path: "/directions/development",
    title: "Разработка сайтов, CRM и Telegram-ботов под ключ",
    description:
        "Разработка от студии Katyusha: лендинги, корпоративные сайты, веб-приложения, CRM, Telegram-боты и Mini App, сервисы на Rust. Цены от 100 $, под ключ.",
    socialTitle: "Разработка",
    socialDescription:
        "Сайты, веб-приложения, CRM, Telegram-боты и сервисы на Rust от студии Katyusha.",
    keywords: ["разработка сайтов", "лендинг под ключ", "разработка CRM", "Telegram-бот", "Telegram Mini App", "Rust"],
});
