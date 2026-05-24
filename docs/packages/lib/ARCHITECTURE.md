# Архитектура packages/lib

> Shared-утилиты и type-guard'ы. Пакет: `@katyusha/lib`

## Назначение

Общие утилиты и вспомогательные типы, не привязанные к конкретному приложению.

## Структура `src/`

```
src/
  index.ts        — Public API
  obj.ts          — Key, Obj, DeepPartial
  react.ts        — WithChilrden, WithStyling, WithBase, Props
  routes.ts       — RouteContext (типы для Next.js route handlers)
  type-guard.ts   — typeGuard — runtime type-narrowing утилита
```

## Правила использования

- Импортировать через `@katyusha/lib`
- В приложениях `shared/lib/props/index.ts` реэкспортирует `@katyusha/lib`
- Только универсальные утилиты — без UI и бизнес-логики

## Зависимости

```
@katyusha/lib → нет зависимостей
```
