"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { MotionLargeHead, cn } from "@/shared/ui";
import { TextedLogo } from "@/shared/ui/logo";

// Действие на терминальном экране: либо переход по ссылке, либо колбэк (например error.reset)
export type StatusAction =
    | { label: string; href: string }
    | { label: string; onClick: () => void };

type StatusScreenProps = {
    /** Код статуса в акцентном чипе: 404 / 500 / 403 */
    code: string;
    /** Заголовок-предложение голосом студии — главный элемент экрана */
    title: string;
    actions: StatusAction[];
};

const actionClassName =
    "tap w-fit text-mb-big sm:text-big -tracking-[5%] underline-hovered-text";

export const StatusScreen = ({ code, title, actions }: StatusScreenProps) => {
    const reduce = useReducedMotion();

    // Вход мирроит hero главной (textOnceStaticAnimation): мягкий fade на mount.
    // При prefers-reduced-motion отдаём пустые пропсы — элемент виден сразу, без сдвига.
    const enter = (delay: number) =>
        reduce
            ? {}
            : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                      duration: 0.6,
                      delay,
                      ease: [0.22, 1, 0.36, 1] as const,
                  },
              };

    return (
        <main className="relative min-h-screen w-full flex flex-col overflow-hidden">
            {/* Лого-эскейп: единственный путь навигации на терминальном экране */}
            <Link
                href="/"
                aria-label="На главную"
                className="fixed top-0 left-0 z-10 flex h-12 items-center px-3 sm:h-20 sm:px-12.5"
            >
                <TextedLogo className="text-[15px] font-bold -tracking-[7%] hover:underline sm:text-medium-head" />
            </Link>

            <section className="flex w-full flex-1">
                <div className="mx-auto flex w-full max-w-480 flex-col justify-end gap-5 px-3 pb-8 sm:gap-8 sm:px-12.5 sm:pb-20">
                    {/* Единственная точка цвета на чёрно-белом экране — глиняный акцент студии.
                        Чёрный текст на #ac8d74 даёт контраст ~7:1 (AA passes). */}
                    <motion.div
                        {...enter(0)}
                        className="w-fit bg-accent px-3 py-1 leading-none sm:px-4 sm:py-1.5"
                    >
                        <span className="text-mb-small-head -tracking-[5%] tabular-nums text-sub sm:text-small-head">
                            {code}
                        </span>
                    </motion.div>

                    <MotionLargeHead
                        tag="h1"
                        {...enter(0.08)}
                        className="max-w-[18ch] text-balance"
                    >
                        {title}
                    </MotionLargeHead>

                    <motion.div
                        {...enter(0.16)}
                        className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1"
                    >
                        {actions.map((action, index) =>
                            "href" in action ? (
                                <Link
                                    key={index}
                                    href={action.href}
                                    className={actionClassName}
                                >
                                    {action.label}
                                </Link>
                            ) : (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={action.onClick}
                                    className={cn(actionClassName, "text-start")}
                                >
                                    {action.label}
                                </button>
                            ),
                        )}
                    </motion.div>
                </div>
            </section>
        </main>
    );
};
