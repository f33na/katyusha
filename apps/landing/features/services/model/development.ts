import { withId } from "@/shared/lib/arr";
import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";

export const developmentDirection: Direction = {
    slug: "development",
    title: "РАЗРАБОТКА",
    label: "разработка",
    description: "Цифровые продукты для бизнеса. Web, CRM, боты, системы.",
};

export const developmentServices: Service[] = withId([
    {
        title: "ВЕБ",
        directionSlug: "development",
        subs: withId([
            { title: "landing page", cost: 300 },
            { title: "корпоративный сайт", cost: 600 },
            { title: "веб-приложение (SPA / SSR)", cost: 800 },
            { title: "интеграция с API и бэкендом", cost: 200 },
        ]),
    },
    {
        title: "CRM / CMS",
        directionSlug: "development",
        subs: withId([
            { title: "CRM под задачи бизнеса", cost: 500 },
            { title: "CMS управление контентом", cost: 400 },
            { title: "автоматизация и интеграции", cost: 300 },
        ]),
    },
    {
        title: "TG БОТЫ",
        directionSlug: "development",
        subs: withId([
            { title: "бот для бизнеса / поддержки", cost: 150 },
            { title: "интеграция с CRM", cost: 100 },
            { title: "Mini App (Telegram Web App)", cost: 350 },
        ]),
    },
    {
        title: "RUST + TS",
        directionSlug: "development",
        subs: withId([
            { title: "высоконагруженные сервисы (Rust)", cost: 1000 },
            { title: "TypeScript сервисы и библиотеки", cost: 300 },
            { title: "CLI утилиты и инструменты", cost: 200 },
        ]),
    },
    {
        title: "БИЗНЕС ПО",
        directionSlug: "development",
        subs: withId([
            { title: "системы автоматизации процессов", cost: 500 },
            { title: "дашборды и аналитика", cost: 400 },
            { title: "мягкие системы и инструменты", cost: 300 },
        ]),
    },
    {
        title: "TRADING BOTS β",
        directionSlug: "development",
        subs: withId([
            { title: "алготрейдинг боты" },
            { title: "backtesting и аналитика" },
            { title: "интеграция с биржами" },
        ]),
    },
]);
