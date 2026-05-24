# Архитектура apps/crm

> Next.js 15 (App Router, Turbopack). Методология: FSD → @docs/FSD.md

## Назначение

CRM-клиент — веб-приложение для управления контентом. Общается с `apps/backend` по HTTP.  
Разделяет UI-kit с `apps/landing` через `@katyusha/ui`.

## FSD-слои

```
app/                  — Next.js App Router
application/          — Точка входа, глобальные стили (app-слой FSD)
shared/               — Базовые утилиты, UI, конфиг
```

> Слои `views/`, `widgets/`, `features/`, `entities/` — будут добавлены по мере роста функционала.

## Детальная структура

### `app/`

| Маршрут | Группа | Назначение |
|---------|--------|-----------|
| `/login` | `(auth)` | Страница авторизации |
| `/` | `(dashboard)` | Главная панель управления |

### `application/`

| Папка | Содержимое |
|-------|-----------|
| `entrypoint/` | `RootLayout`, `rootMetadata` |
| `styles/` | CSS-переменные и глобальные стили |

### `shared/`

| Сегмент | Что экспортирует |
|---------|-----------------|
| `ui/` | `cn` (classnames) |
| `lib/props/` | Реэкспорт `@katyusha/lib` — типы пропсов |
| `api/` | Базовый API-клиент для запросов к `apps/backend` |
| `config/` | `DOMAIN`, `URL` — адрес backend-сервера |

## Зависимости

```
app/ → application/, shared/
application/ → shared/
shared/ → @katyusha/ui, @katyusha/lib, @katyusha/model
```

Внешние запросы — к `apps/backend` (порт 3000, префикс `/api`).
