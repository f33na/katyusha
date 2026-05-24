import { Page } from "@/widgets/page";
import {
    BigText,
    ExtraLargeHead,
    LargeHead,
    MediumHead,
    MotionExtraLargeHead,
    MotionLargeHead,
    MotionSection,
    MotionText,
    SmallHead,
    Text,
    sectionInViewAnimation,
    textInViewAnimation,
    textInViewAnimationWithDelay,
} from "@/shared/ui";

const once = { once: true };

const components = [
    {
        category: "Типографика",
        description:
            "Набор текстовых компонентов с заданными размерами и стилями. Каждый компонент поддерживает Motion-версию для анимаций.",
        items: [
            {
                name: "ExtraLargeHead",
                description: "Самый крупный заголовок. 75px desktop / адаптив. Используется для hero-секций.",
                preview: <ExtraLargeHead tag="h3">Заголовок XL</ExtraLargeHead>,
            },
            {
                name: "LargeHead",
                description: "Крупный заголовок. 60px desktop. Для секционных заголовков.",
                preview: <LargeHead tag="h3">Заголовок L</LargeHead>,
            },
            {
                name: "MediumHead",
                description: "Средний заголовок. 35px desktop. Для подзаголовков и карточек.",
                preview: <MediumHead tag="h3">Заголовок M</MediumHead>,
            },
            {
                name: "SmallHead",
                description: "Малый заголовок. 25px desktop. Для меток и категорий.",
                preview: <SmallHead tag="h3">Заголовок S</SmallHead>,
            },
            {
                name: "BigText",
                description: "Крупный текст. 24px desktop. Для акцентных параграфов.",
                preview: <BigText>Крупный текст</BigText>,
            },
            {
                name: "Text",
                description: "Основной текст. 18px desktop. Используется повсеместно для body-контента.",
                preview: <Text>Основной текст</Text>,
            },
        ],
    },
    {
        category: "Лейаут",
        description:
            "Компоненты для построения структуры страниц. Section оборачивает контент в стандартный контейнер с отступами.",
        items: [
            {
                name: "Section",
                description:
                    "Базовый блок секции. Включает SectionContainer внутри — стандартный max-width контейнер с отступами px-3 sm:px-12.5, max-w-480.",
                preview: null,
            },
            {
                name: "SectionContainer",
                description:
                    "Контейнер с ограничением ширины и отступами. Используется внутри Section или самостоятельно.",
                preview: null,
            },
            {
                name: "SectionWithoutContainer",
                description:
                    "Секция без внутреннего контейнера. Используется когда контент должен занимать всю ширину (например, видео на hero).",
                preview: null,
            },
            {
                name: "MotionSection / MotionSectionContainer",
                description:
                    "Motion-версии Section и SectionContainer для анимаций через framer-motion. Принимают все HTMLMotionProps.",
                preview: null,
            },
        ],
    },
    {
        category: "Медиа",
        description: "Компоненты для работы с медиа-контентом.",
        items: [
            {
                name: "Video",
                description:
                    "Видео-компонент с autoPlay, loop, muted и playsInline. Принимает src и className. Используется в hero-секции лендинга.",
                preview: null,
            },
        ],
    },
    {
        category: "Бренд",
        description: "Логотип и бренд-элементы студии.",
        items: [
            {
                name: "Logo",
                description: "Иконка логотипа Катюши.",
                preview: null,
            },
            {
                name: "TextedLogo",
                description: "Текстовая версия логотипа — строка «katyusha». Принимает className для кастомизации.",
                preview: null,
            },
        ],
    },
    {
        category: "Анимации",
        description:
            "Пресеты анимаций для motion/react. Используются как spread-пропы на Motion-компонентах.",
        items: [
            {
                name: "textInViewAnimation",
                description:
                    "Плавное появление снизу при попадании в viewport. opacity 0→1, y 10→0 за 0.6s с задержкой 0.3s.",
                preview: null,
            },
            {
                name: "textInViewAnimationWithDelay(index)",
                description:
                    "То же, но с configurable задержкой на основе индекса. 0.3 + 0.3 * index — для stagger-эффектов.",
                preview: null,
            },
            {
                name: "sectionInViewAnimation",
                description:
                    "Анимация для целых секций. opacity 0→1, y 50→0 за 0.6s. Более выраженный вход.",
                preview: null,
            },
            {
                name: "textOnceStaticAnimation",
                description:
                    "Одноразовая анимация появления без inView-тригера. Для элементов, которые анимируются при монтировании.",
                preview: null,
            },
        ],
    },
    {
        category: "Утилиты",
        description: "Вспомогательные функции.",
        items: [
            {
                name: "cn(...classes)",
                description:
                    "Утилита для условного объединения className строк. Обёртка над clsx/tailwind-merge.",
                preview: null,
            },
            {
                name: "withId(arr)",
                description:
                    "Добавляет поле id: number к каждому объекту массива на основе индекса. Используется для key в списках.",
                preview: null,
            },
            {
                name: "isClient()",
                description:
                    "Возвращает true если код выполняется в браузере (typeof window !== 'undefined'). Для SSR-безопасных проверок.",
                preview: null,
            },
        ],
    },
];

export const UikitPage = () => {
    return (
        <Page className="gap-15 sm:gap-40 pb-7.5 sm:pb-20">
            <MotionSection
                containerClassName="gap-5 sm:gap-12.5 pt-20 sm:pt-40"
                {...sectionInViewAnimation}
                viewport={once}
            >
                <MotionExtraLargeHead {...textInViewAnimation} viewport={once} tag="h1">
                    KATYUSHA UI KIT
                </MotionExtraLargeHead>
                <div className="flex flex-col md:flex-row gap-4.5">
                    <div className="flex-1 hidden md:block" />
                    <MotionText
                        {...textInViewAnimationWithDelay(0)}
                        viewport={once}
                        className="flex-1"
                    >
                        Внутренняя библиотека компонентов студии Катюша.
                        Пакет @katyusha/ui содержит всё необходимое для
                        построения консистентных интерфейсов в экосистеме
                        студии.
                    </MotionText>
                    <MotionText
                        {...textInViewAnimationWithDelay(1)}
                        viewport={once}
                        className="flex-1"
                    >
                        Типографика, лейаут, медиа, анимации и утилиты —
                        всё в одном пакете.
                    </MotionText>
                </div>
            </MotionSection>

            {components.map(({ category, description, items }) => (
                <MotionSection
                    key={category}
                    containerClassName="gap-7 sm:gap-10"
                    {...sectionInViewAnimation}
                    viewport={once}
                >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5 border-b border-sub pb-4 sm:pb-5">
                        <MotionLargeHead
                            {...textInViewAnimation}
                            viewport={once}
                            tag="h2"
                            className="flex-1"
                        >
                            {category.toUpperCase()}
                        </MotionLargeHead>
                        <MotionText
                            {...textInViewAnimationWithDelay(0)}
                            viewport={once}
                            className="flex-1 text-sub"
                        >
                            {description}
                        </MotionText>
                    </div>

                    <div className="flex flex-col gap-7 sm:gap-10">
                        {items.map(({ name, description: desc, preview }, i) => (
                            <div
                                key={name}
                                className="flex flex-col sm:flex-row gap-3 sm:gap-10"
                            >
                                <MotionText
                                    {...textInViewAnimationWithDelay(i)}
                                    viewport={once}
                                    className="sm:w-60 shrink-0 font-bold"
                                >
                                    {name}
                                </MotionText>
                                <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                                    <MotionText
                                        {...textInViewAnimationWithDelay(i + 0.5)}
                                        viewport={once}
                                        className="text-sub"
                                    >
                                        {desc}
                                    </MotionText>
                                    {preview && (
                                        <div className="border border-sub rounded p-4 sm:p-5">
                                            {preview}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </MotionSection>
            ))}
        </Page>
    );
};
