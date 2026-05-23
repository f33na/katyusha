Перед работой прочитай:

- @GLOSSARY.md
- @ARHCITECTURE.md

## Быстрая навигация

| Путь             | Назначение                                         |
| ---------------- | -------------------------------------------------- |
| @apps/backend/   | NestJS API, порт 3000, префикс `/api`              |
| @apps/crm/       | Next.js CRM, порт 3001, архитектура FSD            |
| @apps/landing/   | Next.js лендинг студии, порт 3002, архитектура FSD |
| @packages/model/ | Модели данных (domain entities, DTO, enums) — `@katyusha/model` |
| @packages/ui/    | Общие React-компоненты — `@katyusha/ui`            |

## Правила

- Конвенция коммитов — `GIT_CONVENTION.md`.
- FSD-правило импортов: верхний слой не импортирует из нижнего.
