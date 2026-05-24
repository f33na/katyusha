# @katyusha/ui

Перед работой прочитай:
- @docs/packages/ui/ARCHITECTURE.md

## Правила

- Только presentational компоненты — без бизнес-логики
- Не импортировать `@katyusha/model` и `@katyusha/lib`
- Public API — через `src/index.ts`
- Стили — через CSS-переменные из `styles/tokens.css`
- Новый компонент → файл в `src/components/`, экспорт в `src/index.ts`
