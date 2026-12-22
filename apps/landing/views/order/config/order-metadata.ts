import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const orderMetadata: Metadata = buildPageMetadata({
    path: "/order",
    title: "Заказать дизайн или разработку проекта онлайн",
    description:
        "Расскажите о задаче, и студия Katyusha возьмёт проект в работу: дизайн, брендинг, сайты, CRM и Telegram-боты под ключ. Магнитогорск, работаем по всему миру.",
    socialTitle: "Заказать проект",
    socialDescription:
        "Расскажите о задаче, и студия Katyusha возьмёт проект в работу.",
});
