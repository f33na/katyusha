# Архитектура packages/ui

> Shared React-компоненты и стили. Пакет: `@katyusha/ui`

## Назначение

Единый UI-kit для `apps/landing` и `apps/crm`. Обеспечивает визуальную согласованность между приложениями.

## Структура `src/`

```
src/
  index.ts              — Public API пакета
  components/
    logo.tsx            — Логотип студии
    section.tsx         — Контейнер секции (Section, SectionContainer, SectionWithoutContainer, MotionSection)
    text.tsx            — Типографика (Text, SmallHead, BigText, LargeHead, ExtraLargeHead, + Motion-версии)
    video.tsx           — Видео-компонент
  animations/
    index.ts            — motion-пропсы для анимаций (textOnceStaticAnimation, textInViewAnimation, sectionInViewAnimation)
  styles/
    index.ts            — реэкспорт CSS-файлов
    reset.css           — CSS-сброс
    tokens.css          — CSS-переменные (цвета, типографика, сетка)
    utilities.css       — утилитарные классы
    lenis.css           — стили smooth-scroll (Lenis)
    focus-visible.css   — стили фокуса для доступности
  utils/
    cn.ts               — classnames-утилита (tailwind-merge + clsx)
    arr.ts              — withId, WithId, WithTitle
    is-client.ts        — isClient guard
```

## Правила использования

- Импортировать только через `@katyusha/ui` (не из подпапок напрямую)
- В приложениях `shared/ui/index.ts` реэкспортирует `@katyusha/ui` — используй `@/shared/ui`
- Не добавлять бизнес-логику — только presentational компоненты и утилиты

## Зависимости

```
@katyusha/ui → react, motion/react, tailwind-merge, clsx
```

Не зависит от `@katyusha/model` или `@katyusha/lib`.
