# backend

Перед работой прочитай:
- @docs/CLEAN_DDD.md
- @docs/backend/ARCHITECTURE.md
- @docs/backend/GLOSSARY.md

## Структура feature-модуля

```
src/<feature>/
  <feature>.module.ts       — NestJS Module (Bounded Context)
  <feature>.controller.ts   — HTTP-слой: маршруты, валидация DTO
  <feature>.service.ts      — Application Service: бизнес-логика
  domain/                   — Entity, Value Object, Domain Service
  infrastructure/           — Repository реализация, внешние адаптеры
```

## Правила

- Бизнес-логика — только в service, не в controller
- Типы из `@katyusha/model` — не дублировать локально
- Один bounded context = один NestJS Module
- Repository: интерфейс в domain, реализация в infrastructure
