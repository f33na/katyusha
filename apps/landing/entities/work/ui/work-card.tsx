import Image from "next/image";
import Link from "next/link";
import { cn, Text } from "@/shared/ui";
import type { Work } from "../model/types";
import { externalSource } from "../lib/external-source";

type WorkCardProps = {
    work: Work;
    className?: string;
    /** Приоритетная загрузка обложки (первые карточки на экране) */
    priority?: boolean;
};

export const WorkCard = ({ work, className, priority }: WorkCardProps) => {
    const { slug, title, year, kind, cover } = work;
    const source = externalSource(work.externalHref);

    return (
        <Link
            href={`/portfolio/${slug}`}
            aria-label={`Открыть работу: ${title}`}
            className={cn(
                "group flex sm:flex-col gap-2 sm:gap-5 focus-visible:outline-2",
                className
            )}
        >
            <div className="w-1/2 sm:w-full shrink-0 relative aspect-170/90 sm:aspect-450/575 border-sub border overflow-hidden">
                {cover ? (
                    <Image
                        src={cover}
                        alt={`${title}. ${kind}, ${year}`}
                        fill
                        priority={priority}
                        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.04] group-hover:invert"
                    />
                ) : (
                    <div className="center-gor h-full text-hint">
                        <Text className="text-hint">{kind}</Text>
                    </div>
                )}

                {/* Метка платформы и стрелка появляются при наведении */}
                <div className="pointer-events-none absolute inset-0 hidden sm:flex flex-col justify-between p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="self-end text-primary mix-blend-difference text-common leading-none">
                        ↗
                    </span>
                    {work.hasShowcase ? (
                        <span className="self-start text-primary mix-blend-difference text-mb-common sm:text-common leading-none">
                            кейс
                        </span>
                    ) : (
                        source && (
                            <span className="self-start text-primary mix-blend-difference text-mb-common sm:text-common leading-none">
                                {source.short.toLowerCase()}
                            </span>
                        )
                    )}
                </div>
            </div>

            <section className="flex-1 sm:flex-none min-w-0 border-sub border-t sm:border-0! pt-2 sm:pt-0 flex flex-col sm:flex-row sm:justify-between items-end sm:items-stretch gap-0.5">
                <Text className="sm:flex-9 sm:pl-2.5 text-end sm:text-start group-hover:underline">
                    {title}
                </Text>
                <div className="flex flex-col-reverse sm:flex-row flex-4 justify-between sm:gap-2.5">
                    <Text className="text-hint tabular-nums">{year}</Text>
                    <Text className="text-hint">{kind}</Text>
                </div>
            </section>
        </Link>
    );
};
