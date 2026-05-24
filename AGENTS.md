Перед работой прочитай:

- @docs/GLOSSARY.md
- @docs/ARCHITECTURE.md
- @docs/FSD.md
- @docs/CLEAN_DDD.md

## Быстрая навигация

| Путь             | Назначение                                                      |
| ---------------- | --------------------------------------------------------------- |
| @apps/backend/   | NestJS API, порт 3000, префикс `/api`                           |
| @apps/crm/       | Next.js CRM, порт 3001, архитектура FSD                         |
| @apps/landing/   | Next.js лендинг студии, порт 3002, архитектура FSD              |
| @packages/model/ | Модели данных (domain entities, DTO, enums) — `@katyusha/model` |
| @packages/ui/    | Общие React-компоненты — `@katyusha/ui`                         |
| @packages/lib/   | Общие утилиты и type-guards — `@katyusha/lib`                   |

## Документация по приложениям и пакетам

| Компонент | Архитектура                          | Глоссарий                 |
| --------- | ------------------------------------ | ------------------------- |
| landing   | @docs/landing/ARCHITECTURE.md        | @docs/landing/GLOSSARY.md |
| crm       | @docs/crm/ARCHITECTURE.md            | @docs/crm/GLOSSARY.md     |
| backend   | @docs/backend/ARCHITECTURE.md        | @docs/backend/GLOSSARY.md |
| ui        | @docs/packages/ui/ARCHITECTURE.md    | —                         |
| model     | @docs/packages/model/ARCHITECTURE.md | —                         |
| lib       | @docs/packages/lib/ARCHITECTURE.md   | —                         |

## Правила

- Конвенция коммитов — @docs/GIT_CONVENTION.md
  - Делаешь коммиты по мере выполнения задач

- **Изменение архитектуры или глоссария:** если реализация фичи требует изменить структуру слоёв, добавить/переименовать концепт в глоссарии или изменить межмодульные зависимости — **спроси разрешения** перед тем как менять доку. Опиши, что именно изменится и почему. Только после явного подтверждения обновляй соответствующий `ARCHITECTURE.md` или `GLOSSARY.md`.
