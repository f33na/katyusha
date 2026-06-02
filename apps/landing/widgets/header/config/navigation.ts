import { withId } from "@/shared/lib/arr";

export const navigation = {
    root: {
        toId: "hero",
        id: 0,
        title: "katyusha",
        type: "toId",
    },
    navs: withId([
        {
            type: "link",
            href: "/about",
            title: "О нас",
        },
        {
            type: "link",
            href: "/directions",
            title: "Направления",
        },
        {
            type: "toId",
            toId: "services",
            title: "Услуги",
        },
        {
            type: "toId",
            toId: "portfolio",
            title: "Портфолио",
        },
        {
            type: "link",
            href: "/order",
            title: "Заказать",
        },
    ] as const),
} as const;
