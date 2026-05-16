# Todo

## Сейчас

- [ ] Запустить `npm install`
- [ ] Скопировать `.env.example` → `.env` в `apps/backend/` и заполнить
- [ ] Проверить запуск всех трёх приложений (`turbo run dev`)

## Позже

- [ ] Подключить TypeORM + PostgreSQL к backend (DatabaseModule)
- [ ] Настроить Redis + ioredis к backend
- [ ] Реализовать AuthModule (JWT-стратегия, login endpoint)
- [ ] Начать компоненты `@katyusha/ui` (первые shadcn-inspired компоненты)
- [ ] Настроить Zustand store в CRM (auth slice, user slice)
- [ ] Сделать форму логина в CRM с react-hook-form + zod

## Идеи

- Tokens Studio для дизайн-токенов между Figma и `@katyusha/ui`
- Playwright E2E для критических потоков CRM
- Docker Compose для локального запуска Postgres + Redis
