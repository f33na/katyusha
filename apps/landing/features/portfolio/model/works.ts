import type { Work } from "@/entities/work";

/**
 * Единый источник правды по работам портфолио (DI-точка фичи).
 * И главная страница, и /portfolio, и детальные страницы читают отсюда.
 *
 * Чтобы добавить работу с базовым шаблоном — добавь объект сюда.
 * Чтобы сделать самописный showcase — поставь `hasShowcase: true`
 * и зарегистрируй компонент в views/portfolio/showcases/registry.
 */
export const works: Work[] = [
    // ── ВЕБ-ДИЗАЙН ──────────────────────────────────────────────
    {
        slug: "katyusha-site",
        title: "Сайт студии Katyusha",
        category: "web",
        year: "2025",
        kind: "сайт",
        summary:
            "Лендинг студии как главный кейс: чёрное на off-white, View Transitions, " +
            "Lenis и FSD-архитектура на Next.js.",
        cover: "/images/katyusha-book.webp",
        externalHref: "https://katyusha.com",
        hasShowcase: true,
    },

    // ── ВИДЕО ───────────────────────────────────────────────────
    {
        slug: "who-want-smoke",
        title: "«who want smoke??» – Nardo Wick (quick)",
        category: "video",
        year: "2024",
        kind: "эдит",
        summary: "Скоростной эдит на трек Nardo Wick: жёсткий монтаж по битам и плотный цветокор.",
        cover: "/images/who-want-smoke.webp",
        externalHref:
            "https://www.instagram.com/p/C7RL53IoTV6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        role: "монтаж, цветокоррекция",
        description: [
            "Короткий клип-эдит на трек Nardo Wick. Монтаж выстроен по ударным: каждый рез попадает в бит, темп растёт к припеву.",
            "Цвет уведён в тёплую тень с контрастными засветами: картинка читается даже в ленте на маленьком экране.",
        ],
    },
    {
        slug: "alive",
        title: "ALIVE – Playboi Carti & YoungBoy Never Broke Again",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Клип-эдит на ALIVE: работа с динамикой, ритмический монтаж, переходы и графика.",
        cover: "/images/alive.webp",
        externalHref: "https://www.youtube.com/watch?v=wX3aPiVCr7s",
        role: "монтаж, VFX",
        description: [
            "Полноформатный эдит на ALIVE. Структура клипа держится на смене динамики: спокойные планы между всплесками монтажа.",
            "Переходы и графика сделаны под характер трека, без лишнего шума на экране.",
        ],
    },
    {
        slug: "munyun",
        title: "MUNYUN (filler edit)",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Filler-эдит: компактный монтаж, акцент на ритме и фактуре кадра.",
        cover: "/images/munyun.webp",
        externalHref:
            "https://www.instagram.com/p/DKhgb03NVOH/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        role: "монтаж",
        description: [
            "Короткий filler-эдит для ленты. Задача: удержать внимание первые секунды и довести до конца на одном дыхании.",
        ],
    },
    {
        slug: "la-collectionneuse",
        title: "La collectionneuse.",
        category: "video",
        year: "2024",
        kind: "эдит",
        summary: "Атмосферный эдит с акцентом на фактуру плёнки и медленный ритм.",
        cover: "/images/la-collectionneuse.webp",
        externalHref: "https://www.youtube.com/watch?v=Td3DDxp7glE",
        role: "монтаж, цветокоррекция",
        description: [
            "Эдит в спокойном ритме: длинные планы, зернистая фактура, приглушённый цвет. Монтаж работает на настроение, а не на скорость.",
        ],
    },
    {
        slug: "paindfull",
        title: "PAIDNFULL",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Динамичный эдит с плотным монтажом и контрастной графикой.",
        cover: "/images/paindfull.webp",
        externalHref: "https://www.youtube.com/watch?v=JHFfbRp45UI",
        role: "монтаж, VFX",
        description: [
            "Эдит с высокой плотностью резов и контрастной графикой поверх кадра. Темп держится ровным от первого до последнего такта.",
        ],
    },
    {
        slug: "kick-out",
        title: "kick out",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Ритмический эдит, собранный вокруг ударной партии трека.",
        cover: "/images/kick-out.webp",
        externalHref: "https://www.youtube.com/watch?v=PoEu8NvToYM",
        role: "монтаж",
        description: [
            "Монтаж построен вокруг ударной партии: резы ложатся на кик, картинка дышит вместе с битом.",
        ],
    },
    {
        slug: "saw-x",
        title: "SAW X",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Жёсткий эдит в эстетике хоррора: резкий монтаж и холодный цвет.",
        cover: "/images/saw-x.webp",
        externalHref: "https://www.youtube.com/watch?v=j9lNCOU4n7g",
        role: "монтаж, цветокоррекция",
        description: [
            "Эдит в эстетике франшизы SAW: холодный цвет, резкие склейки, напряжение, собранное монтажом.",
        ],
    },
    {
        slug: "glokiana",
        title: "glokiana 4k",
        category: "video",
        year: "2025",
        kind: "эдит",
        summary: "Эдит в 4K с акцентом на чистоту картинки и детализацию.",
        cover: "/images/glokiana.webp",
        externalHref: "https://www.instagram.com/p/DHGZ4ibt_Pr/?img_index=1",
        role: "монтаж",
        description: [
            "Эдит в 4K: ставка на чистую детализированную картинку и аккуратный монтаж без лишних эффектов.",
        ],
    },

    // ── 2Д ──────────────────────────────────────────────────────
    {
        slug: "overseas",
        title: "«Overseas» gfx",
        category: "graphic",
        year: "2025",
        kind: "обложка",
        summary: "Обложка Overseas: типографика и фактура, собранные в один кадр.",
        cover: "/images/overseas.webp",
        externalHref: "https://ru.pinterest.com/pin/909093874779008253/",
        role: "графический дизайн",
        description: [
            "Обложка для релиза Overseas. Композиция держится на контрасте крупной типографики и фактуры фона.",
        ],
    },
    {
        slug: "yolotaro",
        title: "«yolotaro»",
        category: "graphic",
        year: "2024",
        kind: "постер",
        summary: "Постер yolotaro: жёсткая сетка, акцентная типографика, плотный цвет.",
        cover: "/images/yolotaro.webp",
        externalHref: "https://ru.pinterest.com/pin/909093874775853855/",
        role: "графический дизайн",
        description: [
            "Постер yolotaro. Жёсткая сетка и акцентная типографика собирают плакат в одно сильное высказывание.",
        ],
    },
    {
        slug: "font-daxura",
        title: "DAXURA, фонт-пак от GRICH14",
        category: "graphic",
        year: "2024",
        kind: "леттеринг",
        summary: "Кастомный фонт-пак DAXURA: рисованные знаки и единый характер начертания.",
        cover: "/images/font-daxura.webp",
        externalHref: "https://ru.pinterest.com/pin/909093874777145942/",
        role: "леттеринг, шрифтовой дизайн",
        description: [
            "Фонт-пак DAXURA: набор рисованных знаков с единым характером. Леттеринг отрисован под конкретную задачу, а не подобран из готового.",
        ],
    },
    {
        slug: "archetype-design",
        title: "archetype cover design",
        category: "graphic",
        year: "2025",
        kind: "обложка",
        summary: "Обложка archetype: минимум элементов, точная композиция, выдержанный цвет.",
        cover: "/images/archetype-design.webp",
        externalHref: "https://ru.pinterest.com/pin/909093874787899884/",
        role: "графический дизайн",
        description: [
            "Обложка archetype. Минимум элементов, выверенная композиция и сдержанный цвет: всё работает на читаемость с первого взгляда.",
        ],
    },
];
