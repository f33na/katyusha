# landing

Перед работой прочитай:
- @docs/FSD.md
- @docs/landing/ARCHITECTURE.md
- @docs/landing/GLOSSARY.md
- @docs/landing/DESIGN.md

## Слои (FSD-адаптация)

| Слой | Папка |
|------|-------|
| App | `app/` + `application/` |
| Pages | `views/` |
| Widgets | `widgets/` |
| Features | `features/` |
| Entities | `entities/` |
| Shared | `shared/` |

## Правила

- `shared/ui/index.ts` — единственная точка импорта UI; не импортируй `@katyusha/ui` напрямую
- `app/` — только тонкие обёртки: `export default`, `export const metadata`
- Клиентские компоненты — `"use client"` в начале файла
- Новый маршрут → новый view в `views/`, регистрация в `app/`
- Public API каждого слайса — через `index.ts`
