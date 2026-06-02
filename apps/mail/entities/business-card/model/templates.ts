import { CardTemplate } from "./types";

export const CARD_TEMPLATES: CardTemplate[] = [
    {
        id: "studio-standard",
        name: "Studio Standard",
        fields: [
            { key: "name", label: "Имя", value: "", required: true },
            { key: "role", label: "Должность", value: "", required: true },
            { key: "phone", label: "Телефон", value: "", required: true },
            { key: "email", label: "E-mail", value: "", required: true },
            { key: "website", label: "Сайт", value: "" },
        ],
    },
    {
        id: "minimal",
        name: "Minimal",
        fields: [
            { key: "name", label: "Имя", value: "", required: true },
            { key: "phone", label: "Телефон", value: "", required: true },
        ],
    },
    {
        id: "designer",
        name: "Designer",
        fields: [
            { key: "name", label: "Имя", value: "", required: true },
            { key: "role", label: "Должность", value: "", required: true },
            { key: "phone", label: "Телефон", value: "", required: true },
            { key: "email", label: "E-mail", value: "", required: true },
            { key: "behance", label: "Behance", value: "" },
        ],
    },
    {
        id: "katyusha-promo",
        name: "Katyusha Promo",
        fields: [
            {
                key: "tagline",
                label: "Слоган (цитата)",
                value: "Россию умом не понять —\nдизайном можно.",
                required: true,
            },
        ],
    },
    {
        id: "katyusha-team",
        name: "Katyusha Team",
        fields: [
            { key: "telegram1", label: "Telegram 1", value: "@oggri4", required: true },
            { key: "telegram2", label: "Telegram 2", value: "@f33na" },
            { key: "email", label: "E-mail", value: "googlrct@gmail.com", required: true },
            { key: "social1", label: "Social 1", value: "ig @gplaya__" },
            { key: "social2", label: "Social 2", value: "yt @grich_edits" },
        ],
    },
];
