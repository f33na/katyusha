# Глоссарий apps/landing

> Общий глоссарий монорепо → @docs/GLOSSARY.md

| Термин | Определение |
|--------|------------|
| **View** | FSD-аналог страницы; папка в `views/` соответствует одному маршруту |
| **Section** | UI-компонент внутри view, отображающий одну секцию лендинга (hero, portfolio, …) |
| **Widget** | Самодостаточный блок, встраиваемый в layout: `Header`, `Footer`, `Page` |
| **Mar** | Скрытый маршрут управления (`/mar/:user/:password/`); auth через env-переменные `MAR_USER`, `MAR_PASSWORD` |
| **PublicLayout** | Обёртка для публичных маршрутов = Header + children + Footer |
| **PrivateLayout** | Обёртка для авторизованных маршрутов (`/order`) |
| **RootLayout** | Корневой layout: html, body, ReactLenis, шрифт HelveticaNeue |
| **Contact** | Данные одного члена команды (Telegram-ссылка, никнейм): `fenContacts`, `grichContacts` |
| **PortfolioGroup** | Группа работ с типом (ВИДЕО, 2Д, ВЕБ ДИЗАЙН) и массивом `works` |
| **`withId`** | Утилита `shared/lib/arr` — добавляет числовой `id` к каждому элементу массива |
| **`ToButton`** | Кнопка-скролл к элементу по ID (Lenis smooth scroll) |
| **`textOnceStaticAnimation`** | Объект motion-пропсов для одноразовой анимации появления текста |
| **`sectionInViewAnimation`** | Объект motion-пропсов для анимации секции при появлении в viewport |
| **blend-text** | CSS-класс, применяющий `mix-blend-mode` для текста поверх hero-видео |
| **`DOMAIN` / `URL`** | Config-константы из `shared/config` — адрес сайта в dev/production |
| **Direction** | Направление студии (`design` \| `development`); сущность в `entities/direction` |
| **DirectionSlug** | Строковой идентификатор направления: `"design"` или `"development"` |
| **Service** | Услуга с набором подуслуг (`subs`) и ссылкой на направление через `directionSlug: string` |
| **ServiceSub** | Подуслуга: `title` + опциональная цена `cost` в долларах |
| **`directionMap`** | Record из `features/services` — ключ: `DirectionSlug`, значение: `{ direction, services }` |
| **`getDirectionBundle`** | Функция из `features/services` — возвращает `{ direction, services }` по slug |
| **`DirectionCard`** | UI-компонент из `entities/direction` — карточка направления с количеством услуг и ссылкой |
| **`ServicesList`** | UI-компонент из `features/services` — рендерит список Service[] с подуслугами и ценами |
