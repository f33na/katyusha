/**
 * Единая система движения лендинга: кривые, шкала длительностей, пружины и
 * хореография появления. Новые значения добавляются сюда, не в компоненты.
 */

/** Входы: быстрый старт, долгий мягкий доезд. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Выходы: разгон и уход. */
export const EASE_IN = [0.7, 0, 0.84, 0] as const;

/** Шкала, секунды: отклик, смена состояния, вход. */
export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6 } as const;
export const STAGGER = 0.05;

/** Всё, что следует за курсором: критическое затухание, без перелёта. */
export const SPRING_FOLLOW = { stiffness: 170, damping: 26, mass: 1 };
/** Шаг колеса услуг: тот же характер, в строках, а не в пикселях. */
export const SPRING_STEP = { stiffness: 90, damping: 19 };

/** Оркестратор секции: сам не двигается, раздаёт очередь детям. */
export const reveal = {
    initial: "hidden",
    whileInView: "shown",
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    variants: {
        hidden: {},
        shown: { transition: { staggerChildren: STAGGER } },
    },
};

/** Участник очереди. data-reveal гасит смещение при reduced motion (CSS). */
export const revealItem = {
    "data-reveal": true,
    variants: {
        hidden: { opacity: 0, y: 24 },
        shown: {
            opacity: 1,
            y: 0,
            transition: { duration: DURATION.slow, ease: EASE_OUT },
        },
    },
};
