# Архитектура packages/model

> Shared-типы: Entity, DTO, enum. Пакет: `@katyusha/model`

## Назначение

Единственный источник типов для всего монорепо. Все приложения импортируют Domain Entity, DTO и enum отсюда — запрещено дублировать типы локально.

## Структура `src/`

```
src/
  index.ts    — Public API (реэкспортирует всё)
  common.ts   — Базовые типы: ID (string | number), Timestamps
  user.ts     — User, UserRole, CreateUserDto, UpdateUserDto
  auth.ts     — типы авторизации
```

## Правила использования

- Импортировать только через `@katyusha/model`
- Только TypeScript типы и enum'ы — никакого рантайм-кода
- При добавлении нового домена — создай отдельный файл и реэкспортируй из `index.ts`

## Зависимости

```
@katyusha/model → нет зависимостей
```

Не зависит от `@katyusha/ui`, `@katyusha/lib` или приложений.
