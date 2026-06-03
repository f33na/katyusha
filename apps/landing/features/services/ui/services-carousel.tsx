"use client";

// Круговая карусель услуг — «веер» лучей из точки вращения слева: текст идёт
// вдоль луча (веерность). В центре — переключатель направления + крупный счётчик.
// Спицы — это КОНКРЕТНЫЕ под-услуги (subs) всех категорий. Видна только дуга
// справа; сверху и снизу — градиентные секторы, откуда спицы вкатываются и
// выкатываются. Прокрутка по кругу → бесконечность.
// При клике по услуге: счётчик и переключатель уезжают, у спиц снимается
// наклон (текст становится горизонтальным, но они продолжают идти по кругу),
// блок сдвигается влево, справа раскрывается INFO-бокс родительской категории.
// Вращение: лёгкий холостой ход + разгон от скролла страницы + драг с инерцией.

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useVelocity,
} from "motion/react";
import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { BigText, cn, LargeHead, SmallHead, Text } from "@/shared/ui";
import { buildDirectionMap } from "../model/direction-map";
import { ServicesCounter } from "./services-counter";
import { ServiceCost } from "./service-cost";

// Холостое вращение, град/с — колесо живёт даже без действий пользователя.
const IDLE_SPEED = 6;
// Затухание «лишней» скорости (разгон от скролла/драга) — больше = быстрее гаснет.
const SPIN_DECAY = 5;
// Сколько град/с добавляет скорость скролла страницы (px/с * коэффициент).
const SCROLL_BOOST = 0.5;
// Импульс при переключении направления — резкая раскрутка.
const SWITCH_IMPULSE = 900;
// Порог в пикселях: дальше — это драг, а не клик по услуге.
const DRAG_THRESHOLD = 6;
// Видимый сектор (град): дуга вправо от точки вращения. Лучи вне неё скрыты;
// у краёв (сверху/снизу) — секторы, откуда лучи вкатываются и выкатываются.
const VIS_MIN = -76;
const VIS_MAX = 76;
// Ширина «зоны затухания» у краёв сектора (град).
const FADE_RANGE = 24;
// Скорость снятия наклона при открытии инфо (доля/с, 3 ≈ ~0.33с).
// Спицы остаются на окружности, меняется только наклон текста.
const STRAIGHTEN_SPEED = 3;

const priceLabel = (service: Service): string => {
  const costs = service.subs
    .map(({ cost }) => cost)
    .filter((cost): cost is number => typeof cost === "number");
  return costs.length ? `от ${Math.min(...costs)} $` : "по запросу";
};

// Анимации INFO-бокса: контейнер въезжает и каскадом проявляет содержимое.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const infoBox = {
  hidden: { opacity: 0, x: 56 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT,
      when: "beforeChildren" as const,
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    x: 56,
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] as const },
  },
};
const infoItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};
const infoList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

type ServicesCarouselProps = {
  directions: Direction[];
  services: Service[];
};

export const ServicesCarousel = ({
  directions,
  services: allServices,
}: ServicesCarouselProps) => {
  const reduceMotion = useReducedMotion();

  // Карта направлений и плоский список всех под-услуг — из переданного контента.
  const directionMap = useMemo(
    () => buildDirectionMap(directions, allServices),
    [directions, allServices],
  );
  // Плоский список всех под-услуг с их родительской категорией.
  const ITEMS = useMemo(
    () =>
      allServices.flatMap((service) =>
        service.subs.map((sub) => ({ sub, service })),
      ),
    [allServices],
  );
  // Спиц ровно столько, сколько под-услуг — каждая по одному разу на оборот.
  const SPOKES = ITEMS.length;

  // По умолчанию — «разработка» (или первое доступное направление).
  const defaultSlug =
    directions.find((d) => d.slug === "development")?.slug ??
    directions[0]?.slug;
  const [activeSlug, setActiveSlug] = useState<DirectionSlug>(defaultSlug);
  const [selected, setSelected] = useState<Service | null>(null);

  // Следующее направление по кругу — для переключателя в центре.
  const otherSlug = (slug: DirectionSlug): DirectionSlug =>
    directions.find((d) => d.slug !== slug)?.slug ?? slug;

  // Центр (переключатель + счётчик) живёт по выбранному направлению.
  const { direction, services } =
    directionMap[activeSlug] ?? Object.values(directionMap)[0];
  // Направление выбранной категории — для INFO-бокса.
  const selectedDir = selected
    ? (directionMap[selected.directionSlug]?.direction ?? null)
    : null;

  // --- вращение ---
  const rotation = useMotionValue(0);
  const spin = useRef(0); // «лишняя» угловая скорость поверх холостой
  const straighten = useRef(0); // 0 = веер (наклон), 1 = текст без наклона
  const dragging = useRef(false);
  const moved = useRef(false);
  const lastAngle = useRef(0);
  const dragVel = useRef(0);
  const downPoint = useRef({ x: 0, y: 0 });

  const pivotRef = useRef<HTMLDivElement>(null);
  const spokeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useAnimationFrame((_, delta) => {
    // Карусель скрыта на телефоне (display:none) — не жжём rAF впустую.
    if (pivotRef.current?.offsetParent === null) return;
    const dt = Math.min(delta, 64) / 1000;
    // Колесо крутим всегда, когда не тащим рукой: спицы движутся по окружности.
    if (!dragging.current) {
      spin.current += scrollVelocity.get() * dt * SCROLL_BOOST;
      spin.current *= Math.exp(-SPIN_DECAY * dt);
      const idle = reduceMotion ? 0 : IDLE_SPEED;
      rotation.set(rotation.get() + (idle + spin.current) * dt);
    }
    // p — фактор снятия наклона: 0 при закрытом INFO (веер), 1 при открытом
    // (текст горизонтальный). Положение на окружности не меняется.
    const target = selected ? 1 : 0;
    if (straighten.current < target) {
      straighten.current = Math.min(
        target,
        straighten.current + dt * STRAIGHTEN_SPEED,
      );
    } else if (straighten.current > target) {
      straighten.current = Math.max(
        target,
        straighten.current - dt * STRAIGHTEN_SPEED,
      );
    }
    const p = straighten.current;
    const rot = rotation.get();
    const step = 360 / SPOKES;
    for (let i = 0; i < spokeRefs.current.length; i++) {
      const el = spokeRefs.current[i];
      if (!el) continue;
      let a = (((step * i + rot) % 360) + 360) % 360;
      if (a > 180) a -= 360;
      if (a < VIS_MIN || a > VIS_MAX) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        continue;
      }
      const fade = Math.max(
        0,
        Math.min(1, (a - VIS_MIN) / FADE_RANGE, (VIS_MAX - a) / FADE_RANGE),
      );
      // Плавная кривая прозрачности (ease-in-out) — мягче линейного фейда.
      const eased = fade * fade * (3 - 2 * fade);
      el.style.opacity = String(eased);
      el.style.pointerEvents = fade > 0.6 ? "auto" : "none";
      // Спица растёт по мере входа в сектор (scale от 0.82 к 1) — живее.
      const scale = 0.82 + 0.18 * eased;
      // Спица всегда на окружности: rotate(a) translateX(r). Финальный
      // rotate(-a*p) снимает наклон при открытом INFO (p→1) — текст
      // горизонтальный, но продолжает идти по кругу. p=0 → веерность.
      el.style.transform = `rotate(${a}deg) translateX(var(--spoke-r)) rotate(${-a * p}deg) scale(${scale})`;
    }
  });

  // угол указателя относительно точки вращения (центр у счётчика)
  const pointerAngle = (clientX: number, clientY: number) => {
    const rect = pivotRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return (
      (Math.atan2(clientY - rect.top, clientX - rect.left) * 180) / Math.PI
    );
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    moved.current = false;
    dragVel.current = 0;
    downPoint.current = { x: e.clientX, y: e.clientY };
    lastAngle.current = pointerAngle(e.clientX, e.clientY);
    // НЕ захватываем указатель здесь: захват увёл бы итоговый click на
    // контейнер, и onClick спиц/переключателя не сработал бы. Захват —
    // только когда движение пересечёт порог драга (см. onPointerMove).
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dist = Math.hypot(
      e.clientX - downPoint.current.x,
      e.clientY - downPoint.current.y,
    );
    // Пока в зоне клика — колесо не трогаем, чтобы клик остался кликом.
    if (!moved.current) {
      if (dist <= DRAG_THRESHOLD) return;
      moved.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      lastAngle.current = pointerAngle(e.clientX, e.clientY);
      return;
    }
    const angle = pointerAngle(e.clientX, e.clientY);
    let delta = angle - lastAngle.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    rotation.set(rotation.get() + delta);
    dragVel.current = delta * 60;
    lastAngle.current = angle;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId))
      el.releasePointerCapture(e.pointerId);
    spin.current += dragVel.current; // инерция
  };

  const toggleDirection = () => {
    setActiveSlug((slug) => otherSlug(slug));
    spin.current += SWITCH_IMPULSE; // раскрутка при смене темы
  };

  const selectService = (service: Service) => {
    if (moved.current) return; // это был драг, не клик
    setSelected((prev) => (prev?.id === service.id ? null : service));
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        ["--pivot-x" as string]: "13%",
        ["--pivot-y" as string]: "50%",
        ["--spoke-r" as string]: "clamp(170px, 18vw, 300px)",
        touchAction: "pan-y",
      }}
      className="relative h-[clamp(560px,82vh,720px)] w-full select-none overflow-hidden touch-pan-y"
    >
      {/* блок «счётчик + веер» — уезжает влево при открытии INFO, освобождая
              место под бокс справа */}
      <motion.div
        animate={{ x: selected ? "-18%" : "0%" }}
        transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.9 }}
        className="absolute inset-0"
      >
        {/* слой со спицами; начало координат — точка вращения.
                    Положение каждого луча задаётся в rAF (см. useAnimationFrame). */}
        <div
          ref={pivotRef}
          className="absolute h-0 w-0 cursor-grab active:cursor-grabbing"
          style={{ left: "var(--pivot-x)", top: "var(--pivot-y)" }}
        >
          {ITEMS.map(({ sub, service }, i) => {
            const isActive = selected?.id === service.id;
            return (
              <div
                key={i}
                ref={(el) => {
                  spokeRefs.current[i] = el;
                }}
                className="absolute left-0 top-0 opacity-0"
                style={{ transformOrigin: "0 0" }}
              >
                <button
                  onClick={() => selectService(service)}
                  className={cn(
                    "block -translate-y-1/2 whitespace-nowrap font-black uppercase leading-none -tracking-[3%] transition-colors duration-300 text-mb-small-head sm:text-large-head",
                    isActive ? "text-accent" : "text-sub hover:text-accent",
                  )}
                >
                  {sub.title}
                </button>
              </div>
            );
          })}
        </div>

        {/* хаб: переключатель направления + счётчик — отцентрован на точке
                    вращения, клики проходят сквозь пустую область к спицам.
                    Весь хаб (и переключатель, и счётчик) уезжает при открытии INFO. */}
        <motion.div
          animate={{ opacity: selected ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
          style={{ left: "var(--pivot-x)", top: "var(--pivot-y)" }}
        >
          <button
            onClick={toggleDirection}
            className={cn(
              "flex w-fit items-center gap-2 uppercase text-hint transition-colors duration-200 hover:text-main text-mb-common sm:text-common",
              selected ? "pointer-events-none" : "pointer-events-auto",
            )}
          >
            {direction.label}
          </button>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlug + "-count"}
              initial={{ opacity: 0, y: 32, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -32, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServicesCounter
                services={services}
                className="text-[180px] leading-none tabular-nums"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* секторы сверху/снизу: лучи будто вкатываются из них и выкатываются.
              градиент в цвет фона + pointer-events-none, чтобы не мешать драгу/кликам */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[20%] bg-gradient-to-b from-primary via-primary/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[20%] bg-gradient-to-t from-primary via-primary/80 to-transparent" />

      {/* INFO-бокс выбранной категории */}
      <AnimatePresence mode="wait">
        {selected && selectedDir && (
          <motion.div
            key={selected.id}
            variants={infoBox}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute right-0 top-1/2 z-20 flex max-h-[calc(100%-1.5rem)] w-full max-w-[min(92%,520px)] -translate-y-1/2 flex-col gap-4 overflow-y-auto border-sub border bg-primary p-5 sm:gap-6 sm:border-2 sm:p-8"
          >
            <motion.div
              variants={infoItem}
              className="flex items-start justify-between gap-4"
            >
              <SmallHead className="uppercase text-hint">
                {selectedDir.label}
              </SmallHead>
              <button
                onClick={() => setSelected(null)}
                aria-label="Закрыть"
                className="text-hint transition-all duration-300 hover:text-main hover:rotate-90 text-mb-medium-head sm:text-medium-head leading-none"
              >
                ✕
              </button>
            </motion.div>

            <motion.div variants={infoItem}>
              <LargeHead tag="h3">{selected.title}</LargeHead>
            </motion.div>
            <motion.div variants={infoItem}>
              <Text className="text-hint max-w-md">
                {selectedDir.description}
              </Text>
            </motion.div>

            <motion.ul
              variants={infoList}
              className="border-sub border-y sm:border-y-2 flex flex-col"
            >
              {selected.subs.map(({ id, title, cost }, i) => (
                <motion.li
                  key={id}
                  variants={infoItem}
                  className={cn(
                    "flex items-center justify-between gap-4 py-1.5 sm:py-2.5",
                    i !== 0 && "border-sub border-t sm:border-t-2",
                  )}
                >
                  <BigText className="leading-none">{title}</BigText>
                  {typeof cost !== "undefined" && (
                    <ServiceCost
                      className="shrink-0 leading-none text-mb-big sm:text-big text-hint"
                      amount={cost}
                    />
                  )}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={infoItem}
              className="flex items-end justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <Text className="uppercase text-hint">ценник</Text>
                <SmallHead>{priceLabel(selected)}</SmallHead>
              </div>
              <Link
                href="/order"
                target="_blank"
                rel="opener"
                className="hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
              >
                ЗАКАЗАТЬ →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
