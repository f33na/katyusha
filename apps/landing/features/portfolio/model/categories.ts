import type { WorkCategory, WorkCategorySlug } from "@/entities/work";

export const workCategories: WorkCategory[] = [
    {
        slug: "web",
        title: "ВЕБ-ДИЗАЙН",
        label: "сайты и интерфейсы",
        description:
            "Веб-дизайн и фронтенд студии Katyusha: лендинги, интерфейсы, " +
            "дизайн-системы. Сам сайт студии: главный кейс направления.",
        years: "2025",
    },
    {
        slug: "video",
        title: "ВИДЕО",
        label: "эдитинг и клипмейкинг",
        description:
            "Видео-работы студии Katyusha: музыкальные эдиты, клипы, " +
            "монтаж, цветокоррекция и моушн-графика.",
        years: "2023–2025",
    },
    {
        slug: "graphic",
        title: "2Д",
        label: "постеры и обложки",
        description:
            "2D-графика студии Katyusha: обложки, постеры, баннеры, " +
            "айдентика, леттеринг и кастомные шрифты.",
        years: "2024–2025",
    },
];

export const categoryMap: Record<WorkCategorySlug, WorkCategory> = {
    web: workCategories[0],
    video: workCategories[1],
    graphic: workCategories[2],
};
