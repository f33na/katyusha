import Image from "next/image";
import Link from "next/link";
import { Page } from "@/widgets/page";
import {
    BigText,
    LargeHead,
    MediumHead,
    MotionExtraLargeHead,
    Section,
    SmallHead,
    Text,
    textInViewAnimation,
} from "@/shared/ui";
import { allWorks, getWorkBySlug } from "@/features/portfolio";
import { WorkCard } from "@/entities/work";
import { WorkSchema } from "../../lib/schema";

const approach = [
    {
        term: "Высокий контраст",
        body: "Чёрное на off-white #f7f7f5. Единственный акцент работает точечно и не размывается по странице.",
    },
    {
        term: "Осмысленное движение",
        body: "View Transitions между маршрутами, плавный скролл на Lenis, входы секций на motion. Reduced-motion остаётся обязательным фолбэком.",
    },
    {
        term: "FSD-архитектура",
        body: "Слои app / application / views / widgets / features / entities / shared. Данные приходят через DI, а не хардкодом в компонентах.",
    },
    {
        term: "Производительность",
        body: "Статическая генерация страниц, next/image для обложек, динамические OG на edge. Быстрее, чем выглядит.",
    },
];

const stack = [
    { name: "Next.js 16", note: "App Router" },
    { name: "React 19", note: "RSC" },
    { name: "TypeScript", note: "строгий режим" },
    { name: "Tailwind CSS v4", note: "токены и тема" },
    { name: "motion", note: "анимации" },
    { name: "Lenis", note: "плавный скролл" },
];

export const KatyushaSiteShowcase = () => {
    const work = getWorkBySlug("katyusha-site");
    const otherWorks = allWorks
        .filter((w) => w.slug !== "katyusha-site" && w.cover)
        .slice(0, 4);

    return (
        <Page className="gap-15 sm:gap-32 pb-20">
            {work && <WorkSchema work={work} />}

            {/* Заголовок */}
            <Section containerClassName="pt-32 sm:pt-40 gap-7.5 sm:gap-12.5">
                <div className="flex items-start justify-between gap-4">
                    <Link
                        href="/portfolio"
                        className="text-hint hover:underline text-mb-common sm:text-common"
                    >
                        ← портфолио
                    </Link>
                    <Text className="text-hint text-mb-common sm:text-common">
                        ВЕБ-ДИЗАЙН · КЕЙС
                    </Text>
                </div>

                <div className="flex flex-col gap-4 sm:gap-7.5">
                    <MotionExtraLargeHead tag="h1" {...textInViewAnimation}>
                        САЙТ, КОТОРЫЙ
                        <br />
                        ВЫ СЕЙЧАС ВИДИТЕ
                    </MotionExtraLargeHead>
                    <BigText className="max-w-2xl text-hint">
                        Лучшее доказательство не в словах о качестве, а в самом
                        исполнении. Сайт студии Katyusha мы считаем главным
                        кейсом: он сделан так же, как мы делаем для клиентов.
                    </BigText>
                </div>
            </Section>

            {/* Обложка с наложенной подписью */}
            <Section>
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/8] border-sub border sm:border-2 overflow-hidden">
                    <Image
                        src="/images/katyusha-book.webp"
                        alt="Сайт студии Katyusha: чёрная типографика на off-white"
                        fill
                        priority
                        sizes="(max-width: 1280px) 100vw, 1216px"
                        className="object-cover"
                    />
                    <span className="blend-text absolute bottom-4 left-4 sm:bottom-7.5 sm:left-7.5 text-mb-large-head sm:text-large-head leading-none -tracking-[5%]">
                        katyusha.com
                    </span>
                </div>
            </Section>

            {/* О проекте: двухколоночный разворот */}
            <Section containerClassName="gap-7.5 sm:gap-12.5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-10">
                    <LargeHead tag="h2" className="sm:col-span-5">
                        ГЛАВНЫЙ
                        <br />
                        КЕЙС
                    </LargeHead>
                    <div className="sm:col-span-7 flex flex-col gap-4 sm:gap-5 max-w-2xl">
                        <Text className="text-pretty">
                            Витрина студии должна за один экран убедить, что
                            здесь умеют. Поэтому сайт несёт двойную нагрузку: он
                            рассказывает о студии и одновременно сам является
                            работой, которую можно оценить.
                        </Text>
                        <Text className="text-pretty">
                            Швейцарский минимализм как база; характер живёт в
                            деталях, копирайте и точечных решениях. Никаких
                            стоковых фото, рядов одинаковых карточек и
                            украшательства ради украшательства.
                        </Text>
                    </div>
                </div>
            </Section>

            {/* Подход */}
            <Section containerClassName="gap-7.5 sm:gap-12.5">
                <SmallHead tag="h2" className="text-hint">
                    ПОДХОД
                </SmallHead>
                <ul className="border-sub border-t sm:border-t-2 flex flex-col">
                    {approach.map(({ term, body }) => (
                        <li
                            key={term}
                            className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-10 border-sub border-b sm:border-b-2 py-5 sm:py-7.5"
                        >
                            <MediumHead tag="h3" className="sm:col-span-5">
                                {term}
                            </MediumHead>
                            <Text className="sm:col-span-7 text-hint max-w-2xl text-pretty">
                                {body}
                            </Text>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Стек */}
            <Section containerClassName="gap-7.5 sm:gap-12.5">
                <SmallHead tag="h2" className="text-hint">
                    СТЕК
                </SmallHead>
                <ul className="grid grid-cols-2 sm:grid-cols-3 border-sub border-t border-l sm:border-t-2 sm:border-l-2">
                    {stack.map((tech) => (
                        <li
                            key={tech.name}
                            className="border-sub border-b border-r sm:border-b-2 sm:border-r-2 p-4 sm:p-7.5 flex flex-col gap-1.5"
                        >
                            <MediumHead tag="p" textSize="small-head">
                                {tech.name}
                            </MediumHead>
                            <Text className="text-hint">{tech.note}</Text>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Живой сайт */}
            <Section>
                <Link
                    href="https://katyusha.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-5 border-sub border sm:border-2 p-5 sm:p-10 hover:bg-sub transition-colors duration-300"
                >
                    <div className="flex flex-col gap-1.5">
                        <Text className="text-hint group-hover:text-white transition-colors duration-300">
                            Живой сайт
                        </Text>
                        <MediumHead
                            tag="p"
                            className="group-hover:text-white transition-colors duration-300"
                        >
                            katyusha.com
                        </MediumHead>
                    </div>
                    <span
                        aria-hidden
                        className="text-large-head leading-none group-hover:text-white transition-colors duration-300"
                    >
                        ↗
                    </span>
                </Link>
            </Section>

            {/* Другие работы */}
            <Section containerClassName="gap-5 sm:gap-7.5">
                <SmallHead tag="h2" className="text-hint">
                    ДРУГИЕ РАБОТЫ
                </SmallHead>
                <ul className="grid grid-cols-2 lg:grid-cols-4 gap-1 gap-y-2.5 sm:gap-y-5">
                    {otherWorks.map((w) => (
                        <li key={w.slug}>
                            <WorkCard work={w} />
                        </li>
                    ))}
                </ul>
            </Section>

            {/* CTA */}
            <Section containerClassName="pt-10 sm:pt-20 flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <LargeHead tag="p">
                    ХОТИТЕ
                    <br />
                    ТАКОЙ ЖЕ?
                </LargeHead>
                <Link
                    href="/order"
                    className="hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
                >
                    ЗАКАЗАТЬ →
                </Link>
            </Section>
        </Page>
    );
};
