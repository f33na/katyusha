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
            type: "toId",
            toId: "order",
            title: "Заказать дизайн",
        },
    ] as const),
} as const;

