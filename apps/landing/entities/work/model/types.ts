export type WorkCategorySlug = "video" | "graphic" | "web";

export type WorkCategory = {
    slug: WorkCategorySlug;
    /** Заголовок группы в портфолио: ВИДЕО / 2Д / ВЕБ-ДИЗАЙН */
    title: string;
    /** Короткое описание группы под заголовком */
    label: string;
    /** Развёрнутое описание направления для SEO/мета */
    description: string;
    /** Диапазон лет, в которые сделаны работы группы */
    years: string;
};

export type Work = {
    slug: string;
    title: string;
    category: WorkCategorySlug;
    year: string;
    /** Тип работы: эдит, постер, обложка, сайт… */
    kind: string;
    /** Короткое описание для карточки и мета-тегов */
    summary: string;
    /** Обложка работы (путь в /public) */
    cover?: string;
    /** Внешняя ссылка на работу: YouTube, Instagram, Pinterest, живой сайт */
    externalHref?: string;
    /** Абзацы описания для базового шаблона детальной страницы */
    description?: string[];
    /** Роль студии в работе: монтаж, VFX, дизайн… */
    role?: string;
    /** Дополнительные изображения для базового шаблона */
    gallery?: string[];
    /**
     * Если true — работа отрисовывается самописной showcase-страницей
     * из views/portfolio/showcases, а не базовым шаблоном.
     */
    hasShowcase?: boolean;
};

export type ExternalSource = {
    platform: "youtube" | "instagram" | "pinterest" | "site";
    /** Подпись для кнопки/ссылки: «Смотреть на YouTube» и т.п. */
    label: string;
    /** Короткая подпись для карточки: «YouTube» */
    short: string;
};
