# crm

Перед работой прочитай:
- @docs/FSD.md
- @docs/crm/ARCHITECTURE.md
- @docs/crm/GLOSSARY.md

## Слои (FSD-адаптация)

| Слой | Папка |
|------|-------|
| App | `app/` + `application/` |
| Shared | `shared/` |

Слои `views/`, `widgets/`, `features/`, `entities/` добавляются по мере роста.

## Правила

- Все запросы к backend через `shared/api/`
- Маршруты делятся на `(auth)` и `(dashboard)` route-groups
- Public API слайса — через `index.ts`
