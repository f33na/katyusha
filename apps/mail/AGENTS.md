# katyusha-mail

Перед работой прочитай:
- @docs/FSD.md
- @docs/mail/DESIGN.md

## Назначение

Утилитарный монолит студии Katyusha. Запускается на порту **4003**.

Функции:
1. Отправка писем через форму (UI → REST API бэкенда: `POST /api/email/send`)
2. Создание, заполнение и скачивание визиток (PDF или PNG)

## Стек

| Технология | Версия / Назначение |
|---|---|
| Next.js | 16, App Router |
| React | 19 |
| Tailwind CSS | v4 |
| Zustand | стейт визитки |
| React Query | мутации и кеш запросов |
| @katyusha/form | Form + FormField + схемы (react-hook-form + zod под капотом) |
| @react-pdf/renderer | генерация PDF |
| html2canvas | генерация PNG |

## FSD-архитектура

| Слой | Папка | Содержимое |
|---|---|---|
| App | `application/` | RootLayout, root-metadata, глобальные стили |
| Pages | `views/` | compose, cards, card-editor, history |
| Widgets | `widgets/` | sidebar (навигация), app-shell (layout wrapper) |
| Features | `features/` | send-email (форма + мутация), fill-card (zustand store + форма), download-card (хуки PDF/PNG) |
| Entities | `entities/` | email (типы), business-card (типы + хардкодные шаблоны) |
| Shared | `shared/` | lib (props, cn), config (роуты), api (fetch-клиент), ui (ре-экспорт @katyusha/ui) |

### Правила

- `shared/ui/index.ts` — единственная точка импорта UI; не импортировать `@katyusha/ui` напрямую
- Формы — только через `@katyusha/form` (`Form`, `FormField`); не использовать `react-hook-form` или `zod` напрямую в компонентах
- `application/` — только тонкие обёртки: `export default`, `export const metadata`
- Клиентские компоненты — `"use client"` в начале файла
- Новый маршрут → новый view в `views/`, регистрация в `app/`
- Public API каждого слайса — через `index.ts`

## Роутинг

| Маршрут | View | Описание |
|---|---|---|
| `/` | — | редирект на `/compose` |
| `/compose` | views/compose | форма отправки письма |
| `/cards` | views/cards | список шаблонов визиток |
| `/cards/[id]` | views/card-editor | редактор конкретного шаблона |
| `/history` | views/history | история отправленных писем |

## Визитки

Шаблоны хардкодно определены в `entities/business-card/model/templates.ts`.

Структура шаблона:
```ts
interface CardTemplate {
  id: string
  name: string
  fields: CardField[]   // массив полей формы (label, key, type)
}
```

Пользователь заполняет поля через `CardFillForm` (features/fill-card) — данные хранятся в Zustand.

Скачивание через features/download-card:
- **PDF** — `@react-pdf/renderer` (хук `useDownloadPdf`)
- **PNG** — `html2canvas` (хук `useDownloadPng`)

## Email

Форма (features/send-email) отправляет `POST` на `NEXT_PUBLIC_API_URL/api/email/send`.

Тело запроса:
```ts
{ to: string; subject: string; body: string }
```

Бэкенд (NestJS) принимает запрос и отправляет письмо через SMTP-транспорт.

## Переменные окружения

| Переменная | Описание |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL бэкенда, например `http://localhost:3000` |

Файл `.env.local` — не коммитить. Пример в `.env.example`.

## Запуск

```bash
npm run dev   # порт 4003
```
