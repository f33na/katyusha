import Image from "next/image";
import Link from "next/link";
import { Page } from "@/widgets/page";
import {
    cn,
    ExtraLargeHead,
    LargeHead,
    Section,
    Text,
} from "@/shared/ui";
import { externalSource, type Work } from "@/entities/work";
import { categoryMap, getRelatedWorks } from "@/features/portfolio";
import { WorkMeta } from "./work-meta";
import { RelatedWorks } from "./related-works";
import { WorkSchema } from "../lib/schema";

const coverAspect: Record<Work["category"], string> = {
    video: "aspect-video",
    graphic: "aspect-[4/5] sm:aspect-[3/2]",
    web: "aspect-[16/10]",
};

type WorkPageProps = {
    work: Work;
};

/**
 * Базовый шаблон детальной страницы работы.
 * Работы с `hasShowcase: true` обслуживаются самописными showcase-страницами,
 * а не этим компонентом.
 */
export const WorkPage = async ({ work }: WorkPageProps) => {
    const category = categoryMap[work.category];
    const source = externalSource(work.externalHref);
    const related = await getRelatedWorks(work.slug);

    const meta = [
        { term: "Тип", value: work.kind },
        { term: "Год", value: work.year },
        { term: "Направление", value: category.title },
        ...(work.role ? [{ term: "Роль", value: work.role }] : []),
    ];

    return (
        <Page className="pb-20">
            <WorkSchema work={work} />

            <Section containerClassName="pt-32 sm:pt-40 gap-7.5 sm:gap-12.5">
                {/* Хлебные крошки + категория */}
                <div className="flex items-start justify-between gap-4">
                    <Link
                        href="/portfolio"
                        className="tap self-start sm:self-auto text-hint hover:underline text-mb-common sm:text-common"
                    >
                        ← портфолио
                    </Link>
                    <Text className="text-hint text-mb-common sm:text-common">
                        {category.title}
                    </Text>
                </div>

                {/* Заголовок */}
                <div className="flex flex-col gap-4 sm:gap-7.5">
                    <ExtraLargeHead tag="h1">{work.title}</ExtraLargeHead>
                    <Text className="text-hint max-w-2xl">{work.summary}</Text>
                </div>

                {/* Обложка */}
                {work.cover && (
                    <div
                        className={cn(
                            "relative w-full border-sub border sm:border-2 overflow-hidden bg-sub/5",
                            coverAspect[work.category]
                        )}
                    >
                        <Image
                            src={work.cover}
                            alt={`${work.title}. ${work.kind}, ${work.year}`}
                            fill
                            priority
                            sizes="(max-width: 1280px) 100vw, 1216px"
                            className="object-cover"
                        />
                    </div>
                )}

                {/* Мета */}
                <WorkMeta items={meta} />

                {/* Описание */}
                {work.description && work.description.length > 0 && (
                    <div className="flex flex-col gap-4 sm:gap-5 max-w-2xl">
                        {work.description.map((paragraph, index) => (
                            <Text key={index} className="text-pretty">
                                {paragraph}
                            </Text>
                        ))}
                    </div>
                )}

                {/* Доп. изображения */}
                {work.gallery && work.gallery.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2.5">
                        {work.gallery.map((src, index) => (
                            <li
                                key={src}
                                className="relative aspect-[4/3] border-sub border sm:border-2 overflow-hidden"
                            >
                                <Image
                                    src={src}
                                    alt={`${work.title}, изображение ${index + 2}`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </li>
                        ))}
                    </ul>
                )}

                {/* Внешняя ссылка */}
                {work.externalHref && source && (
                    <Link
                        href={work.externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-5 border-sub border sm:border-2 p-5 sm:p-7.5 hover:bg-sub transition-colors duration-300"
                    >
                        <Text className="group-hover:text-white transition-colors duration-300">
                            {source.label}
                        </Text>
                        <span
                            aria-hidden
                            className="text-medium-head leading-none group-hover:text-white transition-colors duration-300"
                        >
                            ↗
                        </span>
                    </Link>
                )}

                {/* Другие работы */}
                {related.length > 0 && (
                    <div className="pt-10 sm:pt-20">
                        <RelatedWorks works={related} />
                    </div>
                )}

                {/* CTA */}
                <div className="pt-10 sm:pt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <LargeHead tag="p">
                        ГОТОВЫ
                        <br />
                        НАЧАТЬ?
                    </LargeHead>
                    <Link
                        href="/order"
                        className="tap self-start sm:self-auto hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
                    >
                        ЗАКАЗАТЬ →
                    </Link>
                </div>
            </Section>
        </Page>
    );
};
