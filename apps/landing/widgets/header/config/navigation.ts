import { withId } from "@/shared/lib/arr";

export const navigation = {
    root: {
        toId: "hero",
        id: 0,
        title: "katyusha",
        type: "toId",
    },
    // pinned — пункт остаётся кнопкой в хедере и не дублируется в bubble-меню
    navs: withId([
        {
            type: "link",
            href: "/about",
            title: "О нас",
            rotation: -7,
            pinned: false,
        },
        {
            type: "link",
            href: "/directions",
            title: "Направления",
            rotation: 6,
            pinned: false,
        },
        {
            type: "toId",
            toId: "services",
            title: "Услуги",
            rotation: -5,
            pinned: false,
        },
        {
            type: "link",
            href: "/portfolio",
            title: "Портфолио",
            rotation: 7,
            pinned: false,
        },
        {
            type: "link",
            href: "/order",
            title: "Заказать",
            rotation: -6,
            pinned: true,
        },
    ] as const),
} as const;
