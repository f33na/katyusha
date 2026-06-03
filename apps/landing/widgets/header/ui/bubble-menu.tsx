"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useLenis } from "lenis/react";
import { cn } from "@/shared/ui";
import { ToButton } from "@/shared/lib/nav";
import type { NavItem } from "../model/types";

type BubbleMenuProps = {
  navs: NavItem[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

// Кривые из animate.md: вход — «bubble»-перелёт (ease-out-back), выход — резкий ease-in
const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1] as const;
const EASE_IN = [0.7, 0, 0.84, 0] as const;

// Портал в body доступен только на клиенте. useSyncExternalStore даёт false на
// сервере и true после гидрации — без setState-в-эффекте (запрещён линтом).
const emptySubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

export const BubbleMenu = ({
  navs,
  isOpen,
  onToggle,
  onClose,
}: BubbleMenuProps) => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // В bubble-меню — только незакреплённые пункты (pinned живут кнопками в хедере)
  const menuItems = navs.filter((nav) => !nav.pinned);
  const reduce = useReducedMotion();
  // <ReactLenis root /> не оборачивает children → контекст пуст, useLenis вернёт
  // undefined. Держим вызов на будущее + страхуемся overflow ниже.
  const lenis = useLenis();

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // Портал в body монтируем только на клиенте — иначе SSR-гидрация разойдётся
  const mounted = useIsClient();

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
      const first = overlayRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      first?.focus();
    } else {
      restoreFocusRef.current?.focus?.();
    }
  }, [isOpen]);

  // Esc + ловушка фокуса (Tab циклится между триггером и пунктами меню)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const links = overlayRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!links || links.length === 0) return;
      // Триггер «меню» остаётся видимым и кликабельным — включаем его в цикл
      const focusables = toggleRef.current
        ? [...Array.from(links), toggleRef.current]
        : Array.from(links);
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

  // Затемнение фона: лёгкий fade + blur. Reduced-motion — мгновенный кросс-фейд.
  const backdropVariants: Variants = {
    closed: {
      opacity: 0,
      transition: { duration: reduce ? 0.2 : 0.45, ease: EASE_IN },
    },
    open: { opacity: 1, transition: { duration: reduce ? 0.2 : 0.5 } },
  };

  // Стаггер пунктов наследует open/closed от контейнера
  const listVariants: Variants = reduce
    ? {}
    : {
        closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
        open: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
      };

  // «Bubble»-вход: пункт всплывает из нуля с перелётом, выход — быстро схлопывается
  const itemVariants: Variants = reduce
    ? {
        closed: { opacity: 0 },
        open: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        closed: {
          opacity: 0,
          scale: 0,
          y: 24,
          transition: { duration: 0.22, ease: EASE_IN },
        },
        open: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_OUT_BACK },
        },
      };

  return (
    <>
      {/* Триггер-«бабл»: остаётся в хедере, тонкая обводка наследует blend хедера */}
      <button
        ref={toggleRef}
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Закрыть навигацию" : "Открыть навигацию"}
        aria-expanded={isOpen}
        aria-controls="bubble-menu"
        className={cn(
          "group relative flex size-9 shrink-0 items-center justify-center rounded-none border border-current sm:size-12",
          "transition-transform duration-300 ease-out hover:scale-105 active:scale-95",
        )}
      >
        <span className="sr-only">меню</span>
        <span aria-hidden className="relative block h-4 w-5 sm:w-6">
          <motion.span
            className="absolute left-0 top-[3px] h-0.5 w-full rounded-full bg-current"
            initial={false}
            animate={isOpen ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute bottom-[3px] left-0 h-0.5 w-full rounded-full bg-current"
            initial={false}
            animate={isOpen ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: "easeInOut" }}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                ref={overlayRef}
                id="bubble-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Навигация"
                initial="closed"
                animate="open"
                exit="closed"
                variants={backdropVariants}
                className="fixed inset-0 z-40 flex flex-col overscroll-contain bg-sub/85 backdrop-blur-sm"
              >
                {/* Пункты: крупные блендовые лейблы без «пилюль», белое на затемнении */}
                <motion.ul
                  variants={listVariants}
                  className="blend-text flex flex-1 flex-col items-center justify-center gap-1 px-3 sm:gap-3 sm:px-12.5"
                >
                  {menuItems.map((nav) => {
                    const isActive =
                      nav.type === "link" && pathname === nav.href;
                    const rowClassName = cn(
                      "inline-flex w-fit items-center gap-3 py-1 text-center text-[clamp(2.75rem,11vw,7rem)] font-normal uppercase leading-[0.95] -tracking-[5%] transition-[transform,opacity] duration-300 ease-out hover:scale-[1.04] focus-visible:scale-[1.04] active:scale-95",
                      isActive &&
                        "underline decoration-2 underline-offset-[10px]",
                    );
                    const content = <span>{nav.title.toUpperCase()}</span>;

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
                      <motion.li
                        key={nav.id}
                        variants={itemVariants}
                        style={{ rotate: reduce ? 0 : nav.rotation }}
                        className="origin-center will-change-transform"
                      >
                        {node}
                      </motion.li>
                    );
                  })}
                </motion.ul>

                {/* Нижняя мета */}
                <motion.p
                  variants={itemVariants}
                  className="blend-text shrink-0 px-3 pb-8 text-center text-mb-small-head -tracking-[3%] sm:px-12.5 sm:pb-12 sm:text-small-head"
                >
                  Магнитогорск · worldwide
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};
