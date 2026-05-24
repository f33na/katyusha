# Глоссарий монорепо Katyusha

> Общие термины. Предметные глоссарии: @docs/landing/GLOSSARY.md, @docs/crm/GLOSSARY.md, @docs/backend/GLOSSARY.md

| Термин | Определение |
|--------|------------|
| **Монорепо** | Turborepo-воркспейс, содержащий все apps и packages |
| **App** | Запускаемое приложение в `apps/` (landing, crm, backend) |
| **Package** | Shared-библиотека в `packages/` (model, ui, lib) |
| **FSD** | Feature-Sliced Design — методология организации фронтенд-кода → @docs/FSD.md |
| **Clean DDD** | Clean Architecture + Domain-Driven Design — методология бэкенда → @docs/CLEAN_DDD.md |
| **Landing** | Публичный лендинг студии Katyusha (`apps/landing`, порт 3002) |
| **CRM** | Клиентская панель управления контентом (`apps/crm`, порт 3001) |
| **Backend** | NestJS API-сервер, центральный узел системы (`apps/backend`, порт 3000) |
| **`@katyusha/model`** | Пакет shared-типов: Entity, DTO, enum (`packages/model`) |
| **`@katyusha/ui`** | Пакет shared React-компонентов и стилей (`packages/ui`) |
| **`@katyusha/lib`** | Пакет shared утилит и type-guard'ов (`packages/lib`) |
| **View** | FSD-аналог `page` во фронтенд-приложениях; переименован, чтобы не конфликтовать с `app/` Next.js |
| **Slice** | Группа файлов по домену внутри FSD-слоя (например: `header`, `auth`, `portfolio`) |
| **Segment** | Папка по назначению внутри слайса: `ui`, `model`, `api`, `lib`, `config` |
| **Public API** | `index.ts` слайса — единственная точка входа для внешних импортов |
| **Bounded Context** | Граница модуля, внутри которой термины имеют единственное значение (DDD) |
