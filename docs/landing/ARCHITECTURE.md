# Архитектура apps/landing

> Next.js 15 (App Router, Turbopack). Методология: FSD → @docs/FSD.md  
> Лендинг студии веб-дизайна Katyusha.

## FSD-слои (адаптация)

```
app/                  — Next.js App Router (тонкая обёртка; делегирует в application/ и views/)
application/          — Точка входа приложения (app-слой FSD)
views/                — Экраны (pages-слой FSD; переименован из pages во избежание конфликта с app/)
widgets/              — Самодостаточные UI-блоки
features/             — Пользовательские взаимодействия
entities/             — Бизнес-сущности лендинга
shared/               — Базовые утилиты, UI-kit, конфиг
```

## Детальная структура слоёв

### `app/`

Минимальный Next.js App Router. Файлы только реэкспортируют из FSD-слоёв:
- `layout.tsx` → импортирует стили из `application/styles`, отдаёт `RootLayout`
- `(public)/` — маршруты без авторизации: `/`, `/about`, `/about/uikit`
- `(private)/` — маршруты за авторизацией: `/order`
- `mar/[user]/[password]/` — скрытый management-маршрут (отдаёт `features/mar`)

### `application/`

| Папка | Содержимое |
|-------|-----------|
| `entrypoint/` | `RootLayout` (html+body+Lenis), `rootMetadata` |
| `styles/` | CSS-reset, Lenis-стили, CSS-переменные, шрифты HelveticaNeue |
| `divide/` | `PublicLayout` (Header + children + Footer), `PrivateLayout` |

### `views/`

Каждый вид = папка с `index.ts` (Public API) и `ui/`:

| Вид | Маршрут | Секции / Компоненты |
|-----|---------|---------------------|
| `home/` | `/` | hero, being-form, **directions** (мини), services, portfolio, order |
| `about/` | `/about`, `/about/uikit` | about-page, uikit-page |
| `order/` | `/order` (private) | order-page |
| `directions/` | `/directions`, `/directions/:slug` | `DirectionsPage`, `DirectionServicesPage` |

### `widgets/`

| Виджет | Назначение |
|--------|-----------|
| `header/` | Шапка сайта: логотип, desktop-nav, mobile-nav (motion slide-in) |
| `footer/` | Подвал: контакты команды, соцсети |
| `page/` | `<Page>` — `<main>` с базовыми стилями контейнера |

### `features/`

| Фича | Назначение |
|------|-----------|
| `mar/` | Скрытый маршрут управления: env-авторизация, серверные команды (poem.server.ts) |
| `services/` | Данные направлений и услуг; DI-точка: компонует `Direction` + `Service` entities; `directionMap`, `getDirectionBundle`, `ServicesList`, `ServiceCost`, `ServicesCounter` |

### `entities/`

| Сущность | Модель |
|----------|--------|
| `contacts/` | `BaseContacts`, `fenContacts`, `grichContacts` — данные членов команды |
| `direction/` | `Direction`, `DirectionSlug` — сущность направления студии; `DirectionCard` — UI |
| `entities/service/` | `Service`, `ServiceSub` — сущность услуги; `directionSlug: string` (нет прямой зависимости на direction entity) |

### `shared/`

| Сегмент | Что экспортирует |
|---------|-----------------|
| `ui/` | Реэкспорт `@katyusha/ui` — единая точка входа для UI |
| `lib/arr` | `withId`, `WithId`, `WithTitle` — утилиты массивов |
| `lib/is` | `isClient`, type-guard'ы |
| `lib/nav` | `ToButton`, `CloseButton` — навигация через scroll-to-id |
| `lib/props` | Реэкспорт `@katyusha/lib` — типы пропсов |
| `api/` | Базовый API-клиент (пустой — пока данные хардкодятся) |
| `config/` | `DOMAIN`, `URL` — определяются по `NODE_ENV` |

## Ключевые архитектурные решения

1. **`shared/ui` = реэкспорт `@katyusha/ui`** — весь код импортирует из `@/shared/ui`, а не напрямую из пакета.
2. **`app/` — тонкая обёртка** — файлы роутера содержат только `export default Component` и `export const metadata`, вся логика в FSD-слоях.
3. **`views/` вместо `pages/`** — именование конфликтует с Next.js App Router.
4. **Данные — статические** — portfolio, navigation хардкодятся в слоях; API-интеграция не реализована.
5. **motion/react** — используется для анимаций секций и mobile-nav; клиентские компоненты обязаны иметь `"use client"`.
6. **DI-паттерн для услуг** — `entities/direction` и `entities/service` — чистые типы + UI без данных; `features/services` — единственная точка с данными, компонует entities через `directionMap` и `getDirectionBundle`. Entities не зависят друг от друга (Service использует `directionSlug: string`, не импортирует Direction). Feature — инжектор данных в entity-shapes для views.

## Зависимости

```
app/ → application/, views/, widgets/
application/ → shared/
views/ → widgets/, features/, entities/, shared/
widgets/ → features/, entities/, shared/
features/ → entities/, shared/
entities/ → shared/
shared/ → @katyusha/ui, @katyusha/lib
```
