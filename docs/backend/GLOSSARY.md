# Глоссарий apps/backend

> Общий глоссарий монорепо → @docs/GLOSSARY.md  
> DDD-термины → @docs/CLEAN_DDD.md

| Термин | Определение |
|--------|------------|
| **Feature Module** | NestJS-модуль, инкапсулирующий один Bounded Context |
| **Controller** | HTTP-слой; принимает запросы, валидирует DTO, вызывает Service |
| **Service** | Application Service; оркестрирует Domain, вызывает репозитории |
| **Repository** | Абстракция над БД; интерфейс в Domain, реализация в Infrastructure |
| **DTO** | Data Transfer Object; типы входящих/исходящих данных (из `@katyusha/model`) |
| **ConfigModule** | `@nestjs/config` — глобальный доступ к ENV-переменным |
| **DatabaseModule** | Подключение к PostgreSQL |
| **RedisModule** | Подключение к Redis (кэш, сессии) |
| **`/api`** | Глобальный префикс всех маршрутов backend |
