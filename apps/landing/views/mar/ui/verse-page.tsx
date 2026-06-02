import { CSSProperties } from "react";
import Link from "next/link";

const theme: CSSProperties = {
    "--mar-ink": "#0c0a0b",
    "--mar-cream": "#f1ede6",
    "--mar-wine": "#b1314a",
} as CSSProperties;

const todayLabel = () =>
    new Intl.DateTimeFormat("ru-RU", {
        day: "numeric",
        month: "long",
    }).format(new Date());

type VersePageProps = {
    poem: string;
};

// Страница сегодняшнего стиха — её открывает машина, когда слово собрано.
export const VersePage = ({ poem }: VersePageProps) => {
    return (
        <main
            style={theme}
            className="min-h-screen w-full center-ver gap-8 sm:gap-10 bg-[var(--mar-ink)] px-6 py-20"
        >
            <div className="flex flex-col items-center gap-3">
                <span className="text-[var(--mar-wine)] text-medium-head leading-none">
                    ♥
                </span>
                <span className="text-[var(--mar-wine)] text-common -tracking-[5%] uppercase">
                    стих дня · {todayLabel()}
                </span>
            </div>

            <p className="text-[var(--mar-cream)] text-big sm:text-medium-head -tracking-[5%] leading-relaxed text-center whitespace-pre-line max-w-2xl">
                {poem}
            </p>

            <div className="flex flex-col items-center gap-1 max-w-sm text-center">
                <span className="text-[var(--mar-cream)]/45 text-common -tracking-[5%] leading-snug">
                    Сегодня — этот. Завтра машина соберёт другой.
                </span>
                <span className="text-[var(--mar-cream)]/25 text-common -tracking-[5%] leading-snug">
                    Возвращайся каждый день.
                </span>
            </div>

            <Link
                href="/mar"
                className="text-[var(--mar-cream)]/55 text-common -tracking-[5%] underline decoration-[var(--mar-wine)] underline-offset-4 hover:text-[var(--mar-cream)]/90 transition-colors"
            >
                собрать ещё раз
            </Link>
        </main>
    );
};
