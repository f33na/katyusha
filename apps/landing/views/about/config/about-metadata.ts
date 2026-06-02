import { Metadata } from "next";

export const aboutMetadata: Metadata = {
    title: "О студии",
    description:
        "Katyusha — студия дизайна на стыке смысла и визуального языка. " +
        "Основаны в Магнитогорске, работаем worldwide. " +
        "Принципы: смысл, система, время, контекст.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "О студии | Katyusha",
        description:
            "Katyusha — студия дизайна на стыке смысла и визуального языка. " +
            "Создаём бренды, которые выдерживают время.",
        url: "/about",
    },
    twitter: {
        title: "О студии | Katyusha",
        description:
            "Katyusha — студия дизайна на стыке смысла и визуального языка.",
    },
};
