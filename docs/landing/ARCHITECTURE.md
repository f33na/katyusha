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

| Вид | Маршрут | Секции |
|-----|---------|--------|
| `home/` | `/` | hero, being-form, services, portfolio, order |
| `about/` | `/about`, `/about/uikit` | about-page, uikit-page |
| `order/` | `/order` (private) | order-page |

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

### `entities/`

| Сущность | Модель |
|----------|--------|
| `contacts/` | `BaseContacts`, `fenContacts`, `grichContacts` — данные членов команды |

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
4. **Данные — статические** — portfolio, services, navigation хардкодятся в слоях; API-интеграция не реализована.
5. **motion/react** — используется для анимаций секций и mobile-nav; клиентские компоненты обязаны иметь `"use client"`.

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
