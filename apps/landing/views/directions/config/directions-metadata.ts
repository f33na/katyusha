import { Metadata } from "next";

export const directionsMetadata: Metadata = {
    title: "Направления",
    description:
        "Студия Katyusha работает в двух направлениях: дизайн и разработка. " +
        "Веб-дизайн, 2D, VFX, веб-разработка, CRM, Telegram-боты, Rust/TS-сервисы. " +
        "Полный цикл от идеи до результата.",
    alternates: {
        canonical: "/directions",
    },
    openGraph: {
        title: "Направления | Katyusha",
        description:
            "Дизайн и разработка — полный цикл. Веб-дизайн, VFX, CRM, боты и многое другое.",
        url: "/directions",
    },
    twitter: {
        title: "Направления | Katyusha",
        description:
            "Дизайн и разработка — полный цикл. Веб-дизайн, VFX, CRM, боты и многое другое.",
    },
};
