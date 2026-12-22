import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const aboutMetadata: Metadata = buildPageMetadata({
    path: "/about",
    title: "О студии: дизайн и разработка из Магнитогорска",
    description:
        "Katyusha — студия дизайна и разработки из Магнитогорска. Принципы работы: смысл, система, время и контекст. Делаем бренды и сайты, которые не стареют.",
    socialTitle: "О студии",
    socialDescription:
        "Студия дизайна на стыке смысла и визуального языка. Создаём бренды, которые выдерживают время.",
});
