# Clean Architecture + DDD

> Используется в `apps/backend`.

## Слои (снаружи → вовнутрь)

| Слой | Что содержит | Зависит от |
|------|-------------|-----------|
| **Infrastructure** | БД, HTTP-контроллеры, очереди, внешние API | Application, Domain |
| **Application** | Use Cases (команды/запросы), оркестрация | Domain |
| **Domain** | Entity, Value Object, Aggregate, Domain Service | — |

**Правило:** зависимости всегда направлены **вовнутрь**. Domain не знает о базе данных и HTTP.

## DDD-строительные блоки

| Концепт | Описание |
|---------|---------|
| **Entity** | Объект с уникальным ID; идентичность важна |
| **Value Object** | Неизменяемый объект; идентичность — по значению полей |
| **Aggregate** | Кластер Entity + VO под одним Aggregate Root; внешний код работает только с Root |
| **Repository** | Интерфейс в Domain, реализация в Infrastructure; абстрагирует хранилище |
| **Domain Service** | Логика, которая не принадлежит конкретной Entity |
| **Application Service** | Use Case: принимает команду/запрос, вызывает Domain, сохраняет результат |
| **Domain Event** | Факт, случившийся в домене; источник асинхронной коммуникации между модулями |
| **Bounded Context** | Граница, внутри которой термины имеют единственное значение |

## Ключевой принцип

Проектируй методы, раскрывающие **намерение**, а не открывай поля напрямую:

```ts
// ✅
order.cancel(reason);

// ❌
order.status = "cancelled";
```

## CQRS

- **Command** — изменяет состояние, не возвращает данных
- **Query** — читает состояние, ничего не меняет

Разделение позволяет независимо масштабировать чтение и запись.

## NestJS-маппинг

| DDD | NestJS |
|-----|--------|
| Application Service | `@Injectable()` Service |
| Repository (интерфейс) | Injection Token + Custom Provider |
| Domain Event | EventEmitter2 / внутренний event bus |
| Bounded Context | Feature Module |
| Infrastructure | Module (DatabaseModule, RedisModule, …) |
