# AGENTS.md — Корень монорепо

Перед работой прочитай:
- notes/decisions.md — принятые решения с обоснованием
- notes/todo.md — текущий список задач
- notes/patterns.md — если файл существует
- notes/gotchas.md — если файл существует

## Быстрая навигация

| Путь | Назначение |
|------|-----------|
| `apps/backend/` | NestJS API, порт 3000, префикс `/api` |
| `apps/crm/` | Next.js CRM, порт 3001, архитектура FSD |
| `apps/landing/` | Next.js лендинг студии, порт 3002, архитектура FSD |
| `packages/types/` | Общие TypeScript-типы — `@katyusha/types` |
| `packages/ui/` | Общие React-компоненты — `@katyusha/ui` |
| `notes/` | Документация проекта (lite vault) |

## Правила

- Новые фичи — GitHub Issues, не markdown-файлы.
- Конвенция коммитов — `GIT_CONVENTION.md`.
- FSD-правило импортов: верхний слой не импортирует из нижнего.
- Нашёл паттерн или gotcha — спроси, записать ли в `notes/`.
