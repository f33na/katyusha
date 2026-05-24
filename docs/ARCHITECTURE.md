# Архитектура монорепо Katyusha

> Turborepo-монорепо. Методологии: FSD — @docs/FSD.md, Clean DDD — @docs/CLEAN_DDD.md

## Структура

```
apps/
  landing/  — Next.js лендинг студии, порт 3002    → @docs/landing/ARCHITECTURE.md
  crm/      — Next.js CRM-клиент, порт 3001        → @docs/crm/ARCHITECTURE.md
  backend/  — NestJS API, порт 3000                → @docs/backend/ARCHITECTURE.md
packages/
  model/    — Shared-типы: Entity, DTO, enum        → @docs/packages/model/ARCHITECTURE.md
  ui/       — Shared React-компоненты + стили       → @docs/packages/ui/ARCHITECTURE.md
  lib/      — Shared утилиты и type-guards          → @docs/packages/lib/ARCHITECTURE.md
```

## Взаимосвязи приложений

```
landing ──HTTP /api──→ backend
crm     ──HTTP /api──→ backend

landing  ──→ @katyusha/model, @katyusha/ui, @katyusha/lib
crm      ──→ @katyusha/model, @katyusha/ui, @katyusha/lib
backend  ──→ @katyusha/model, @katyusha/lib
```

- `backend` — «мозг» системы: хранит данные, отдаёт конфиг и контент другим приложениям
- `packages/model` — единственный источник типов для всего монорепо
- `landing` и `crm` разделяют один UI-kit (`packages/ui`)

## Технологический стек

| Область | Технологии |
|---------|-----------|
| Frontend | Next.js 15 (App Router, Turbopack), Tailwind CSS 4, Motion, Lenis |
| Backend | NestJS, PostgreSQL, Redis, ConfigModule |
| Shared | TypeScript, Turborepo, pnpm workspaces |
| Деплой | Docker (Dockerfile в каждом app) |

## Правила межмодульных зависимостей

1. `apps/*` не импортируют друг друга — только через HTTP API
2. `packages/*` не импортируют `apps/*`
3. `packages/ui` не импортирует `packages/model` (UI не знает о бизнес-типах)
4. Все публичные API пакетов — через `src/index.ts`
