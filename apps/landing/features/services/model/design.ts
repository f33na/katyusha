import { paiTitled, withId } from "@/shared/lib/arr";
import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";

export const designDirection: Direction = {
    slug: "design",
    title: "ДИЗАЙН",
    label: "дизайн",
    description: "Визуал, движение, цифровая среда. GFX, VFX, 2D, веб-дизайн.",
};

export const designServices: Service[] = withId([
    {
        title: "ВЕБ-ДИЗАЙН",
        directionSlug: "design",
        subs: paiTitled([
            "ux / ui дизайн",
            "дизайн страниц сайта",
            "адаптация под все устройства",
            "верстка и разработка (frontend)",
            "запуск сайта",
        ]),
    },
    {
        title: "2Д ДИЗАЙН",
        directionSlug: "design",
        subs: withId([
            { title: "графика для соц сетей", cost: 50 },
            { title: "обложки, постеры, баннеры", cost: 100 },
            { title: "айдентика и визуальные элементы бренда", cost: 200 },
            { title: "типографический/символьный логотип", cost: 100 },
            { title: "леттеринг и кастомные шрифты", cost: 150 },
        ]),
    },
    {
        title: "VFX",
        directionSlug: "design",
        subs: withId([
            { title: "музыкальные эдиты и клипы", cost: 250 },
            { title: "промо и reels", cost: 100 },
            { title: "экспериментальные видео форматы" },
            { title: "color correction & color grading", cost: 100 },
            { title: "саунд дизайн", cost: 100 },
        ]),
    },
]);
