# Архитектура apps/backend

> NestJS. Методология: Clean DDD → @docs/CLEAN_DDD.md  
> API-сервер монорепо, порт 3000, префикс `/api`.

## Назначение

Центральный узел системы: хранит данные, обрабатывает бизнес-логику, отвечает на запросы `apps/landing` и `apps/crm`. Является единственной точкой записи в базу данных.

## Структура `src/`

```
src/
  main.ts              — точка входа (bootstrap NestJS)
  app.module.ts        — корневой модуль (импортирует все feature-модули)
  app.controller.ts    — корневой контроллер (healthcheck)
  app.service.ts       — корневой сервис
  common/              — shared-утилиты, декораторы, guards (Infrastructure/Shared)
  database/
    database.module.ts — подключение к PostgreSQL
  redis/
    redis.module.ts    — подключение к Redis
```

## Слои Clean DDD

| Слой | Расположение | Статус |
|------|-------------|--------|
| Domain | `src/<feature>/domain/` | планируется |
| Application | `src/<feature>/<feature>.service.ts` | планируется |
| Infrastructure | `src/database/`, `src/redis/`, контроллеры | реализовано |

> На текущем этапе архитектура находится на стадии scaffolding. Feature-модули будут добавлены по мере развития.

## Модули инфраструктуры

| Модуль | Технология | Назначение |
|--------|-----------|-----------|
| `DatabaseModule` | PostgreSQL | Хранение данных |
| `RedisModule` | Redis | Кэш, сессии, очереди |
| `ConfigModule` | `@nestjs/config` | ENV-переменные (глобальный) |

## Зависимости пакетов

```
backend → @katyusha/model (типы сущностей и DTO)
backend → @katyusha/lib (утилиты)
```

## Конвенции

- Каждая feature — отдельный NestJS-модуль (`feature.module.ts`)
- Контроллеры — только маршрутизация, валидация DTO
- Бизнес-логика — в сервисах (Application Service)
- Прямые запросы к БД — только в репозиториях (Infrastructure)
