# Feature-Sliced Design (FSD)

> Официальная документация: https://feature-sliced.design

## Слои (сверху вниз)

| Слой | Назначение | Может импортировать |
|------|-----------|---------------------|
| `app` / `application` | Точка входа, глобальные провайдеры, стили | Любые слои ниже |
| `pages` / `views` | Экраны приложения (1 маршрут = 1 view) | widgets, features, entities, shared |
| `widgets` | Самодостаточные UI-блоки (header, footer) | features, entities, shared |
| `features` | Пользовательские взаимодействия / use-cases | entities, shared |
| `entities` | Бизнес-сущности домена | shared |
| `shared` | Утилиты, UI-kit, API-клиент, конфиги | — |

**Золотое правило:** модуль импортирует только из слоёв **строго ниже**. Слайсы одного слоя не импортируют друг друга (исключение: `@x`-нотация для entities).

## Слайсы и сегменты

- **Слайс** — группировка по домену внутри слоя: `user`, `auth`, `portfolio`
- **Сегмент** — папка по назначению внутри слайса: `ui`, `model`, `api`, `lib`, `config`

## Public API

Каждый слайс обязан экспортировать только через `index.ts`. Прямые импорты внутренних файлов запрещены.

```ts
// ✅ features/auth/index.ts
export { LoginForm } from "./ui/login-form";
export type { AuthState } from "./model/types";

// ❌ никогда не делай это снаружи
import { LoginForm } from "@/features/auth/ui/login-form";
```

Не используй `export * from "..."` — скрывает реальный API и ломает tree-shaking.

## Адаптация в этом монорепо

В `apps/landing` и `apps/crm` слой `pages` переименован в **`views`** — чтобы избежать конфликта с директорией `app/` Next.js App Router.

Слой `application/` расположен выше `views/` и содержит:
- точку входа (RootLayout, metadata)
- глобальные стили и шрифты
- layout-провайдеры (разделение public/private)

## Что не нужно

- Слой `Processes` — deprecated, не используется
- Не дроби всё на слайсы — три похожих строки лучше ранней абстракции
- Не все слои обязательны: минимум `shared → views → app`
