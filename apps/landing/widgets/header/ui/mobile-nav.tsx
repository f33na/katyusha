"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useLenis } from "lenis/react";
import { cn } from "@/shared/ui";
import { ToButton } from "@/shared/lib/nav";
import { navigation } from "../config/navigation";

type MobileNavProps = {
    isOpen: boolean;
    onClose: () => void;
};

// Кривые из animate.md: вход — ease-out-expo (уверенный), выход — ease-in (быстрее)
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const EASE_IN = [0.7, 0, 0.84, 0] as const;

export const MobileNav = ({ isOpen, onClose }: MobileNavProps) => {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const reduce = useReducedMotion();
    // В текущей разметке <ReactLenis root /> не оборачивает children → контекст пуст,
    // useLenis вернёт undefined. Держим вызов на будущее + страхуемся overflow ниже.
    const lenis = useLenis();

    const panelRef = useRef<HTMLElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const restoreFocusRef = useRef<HTMLElement | null>(null);

    // Лочим скролл фона, пока меню открыто
    useEffect(() => {
        if (!isOpen) return;
        lenis?.stop();
        const html = document.documentElement;
        const prevOverflow = html.style.overflow;
        html.style.overflow = "hidden";
        return () => {
            lenis?.start();
            html.style.overflow = prevOverflow;
        };
    }, [isOpen, lenis]);

    // Фокус внутрь при открытии, возврат на триггер при закрытии
    useEffect(() => {
        if (isOpen) {
            restoreFocusRef.current = document.activeElement as HTMLElement | null;
            closeButtonRef.current?.focus();
        } else {
            restoreFocusRef.current?.focus?.();
        }
    }, [isOpen]);

    // Esc + ловушка фокуса (Tab циклится внутри панели)
    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
                return;
            }
            if (event.key !== "Tab") return;
            const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
                "a[href], button:not([disabled])",
            );
            if (!focusables || focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    // Панель: клип-вайп справа (от угла, где кнопка «меню»). Reduced-motion → простой fade.
    const panelVariants: Variants = reduce
        ? {
              closed: { opacity: 0, transition: { duration: 0.2 } },
              open: { opacity: 1, transition: { duration: 0.2 } },
          }
        : {
              closed: {
                  clipPath: "inset(0% 0% 0% 100%)",
                  transition: { duration: 0.4, ease: EASE_IN },
              },
              open: {
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: 0.55, ease: EASE_OUT_EXPO },
              },
          };

    // Стаггер пунктов наследует open/closed от панели. При reduced-motion стаггера нет.
    const listVariants: Variants = reduce
        ? {}
        : {
              closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
              open: { transition: { staggerChildren: 0.06, delayChildren: 0.16 } },
          };

    const itemVariants: Variants = reduce
        ? { closed: { opacity: 0 }, open: { opacity: 1, transition: { duration: 0.2 } } }
        : {
              closed: {
                  opacity: 0,
                  y: 28,
                  transition: { duration: 0.25, ease: EASE_IN },
              },
              open: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EASE_OUT_EXPO },
              },
          };

    return (
        <motion.aside
            ref={panelRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Навигация"
            inert={!isOpen}
            initial="closed"
            animate={isOpen ? "open" : "closed"}
            variants={panelVariants}
            className={cn(
                "fixed inset-0 z-50 flex flex-col overflow-hidden overscroll-contain bg-accent md:hidden",
                !isOpen && "pointer-events-none",
            )}
        >
            {/* Верхняя строка повторяет геометрию хедера: лого слева, «закрыть» справа */}
            <div className="flex h-12 shrink-0 items-center justify-between px-3 sm:h-20 sm:px-12.5">
                <Link
                    href="/"
                    onClick={onClose}
                    aria-label="На главную"
                    className="flex h-full items-center font-bold text-[15px] -tracking-[7%] text-sub hover:underline sm:text-medium-head"
                >
                    katyusha
                </Link>
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    className="flex h-full items-center font-bold text-[15px] -tracking-[7%] text-sub hover:underline sm:text-small-head"
                >
                    закрыть
                </button>
            </div>

            {/* Навигация: крупные пункты, чёрное на клии (контраст 7.4:1) */}
            <motion.ul
                variants={listVariants}
                className="flex flex-1 flex-col justify-center gap-2 px-3 sm:gap-4 sm:px-12.5"
            >
                {navigation.navs.map((nav) => {
                    const isCta = nav.id + 1 === navigation.navs.length;
                    const isActive = nav.type === "link" && pathname === nav.href;
                    const rowClassName = cn(
                        "group inline-flex w-fit items-center gap-3 py-1.5 text-[44px] font-normal leading-[0.95] -tracking-[5%] text-sub transition-transform duration-300 ease-out hover:translate-x-2 focus-visible:translate-x-2 active:translate-x-2",
                        isActive && "underline decoration-2 underline-offset-[10px]",
                    );
                    const content = (
                        <>
                            <span>{nav.title.toUpperCase()}</span>
                            {isCta && (
                                <span
                                    aria-hidden
                                    className="text-[26px] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                                >
                                    ↗
                                </span>
                            )}
                        </>
                    );

                    let node;
                    if (nav.type === "link") {
                        node = (
                            <Link
                                href={nav.href}
                                onClick={onClose}
                                aria-current={isActive ? "page" : undefined}
                                className={rowClassName}
                            >
                                {content}
                            </Link>
                        );
                    } else if (!isHome) {
                        node = (
                            <Link
                                href={`/#${nav.toId}`}
                                onClick={onClose}
                                className={rowClassName}
                            >
                                {content}
                            </Link>
                        );
                    } else {
                        node = (
                            <ToButton
                                toId={nav.toId}
                                onClick={onClose}
                                className={rowClassName}
                            >
                                {content}
                            </ToButton>
                        );
                    }

                    return (
                        <motion.li key={nav.id} variants={itemVariants}>
                            {node}
                        </motion.li>
                    );
                })}
            </motion.ul>

            {/* Нижняя мета */}
            <motion.p
                variants={itemVariants}
                className="shrink-0 px-3 pb-8 text-mb-small-head -tracking-[3%] text-sub sm:px-12.5 sm:pb-12 sm:text-small-head"
            >
                Магнитогорск · worldwide
            </motion.p>
        </motion.aside>
    );
};
