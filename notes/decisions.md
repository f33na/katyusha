# Решения

- [2026-05-16] **Turborepo + npm workspaces** — три приложения в одном репо; shared-пакеты без npm publish, связываются через workspace-симлинки
- [2026-05-16] **NestJS 11** для backend — зрелая экосистема для JWT, TypeORM, class-validator; один язык (TypeScript) на весь стек; модульная архитектура из коробки
- [2026-05-16] **Next.js 16 (App Router)** для CRM и лендинга — SSR из коробки, файловый роутинг, единый фреймворк на оба фронтенда
- [2026-05-16] **FSD (Feature-Sliced Design)** для фронтендов — скопирован из существующего лендинга, единый подход в crm и landing
- [2026-05-16] **Zero-build shared packages** (`main → ./src/index.ts`) — no build step; Next.js компилирует через transpilePackages, NestJS через nest build
- [2026-05-16] **PostgreSQL + TypeORM** для backend — реляционные данные, проверенная связка с NestJS
- [2026-05-16] **Redis (ioredis)** для кеша и сессий backend
- [2026-05-16] **Vault по lite-версии Shubin Framework** — команда 1–2 человека, MVP-стадия; полный framework подключим когда упрёмся
