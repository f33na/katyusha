// Сбор контента лендинга для seed: импортируем статические TS-источники
// напрямую (алиасы настроены в scripts/tsconfig.json) и приводим к Entry.data.
import type { FieldDef } from "@katyusha/model";

import { works } from "@/features/portfolio/model/works";
import {
  designDirection,
  designServices,
} from "@/features/services/model/design";
import {
  developmentDirection,
  developmentServices,
} from "@/features/services/model/development";
import { grichContacts } from "@/entities/contacts/model/grich";
import { fenContacts } from "@/entities/contacts/model/fen";
import { navigation } from "@/widgets/header/config/navigation";
import { homeMetadata } from "@/views/home/config/home-metadata";
import { aboutMetadata } from "@/views/about/config/about-metadata";
import { directionsMetadata } from "@/views/directions/config/directions-metadata";
import { designMetadata } from "@/views/directions/config/design-metadata";
import { developmentMetadata } from "@/views/directions/config/development-metadata";
import { portfolioMetadata } from "@/views/portfolio/config/portfolio-metadata";
import { orderMetadata } from "@/views/order/config/order-metadata";

export type CollectionSpec = {
  key: string;
  name: string;
  fields: FieldDef[];
};

export type EntrySeed = {
  slug: string;
  data: Record<string, unknown>;
};

export type CollectionSeed = CollectionSpec & { entries: EntrySeed[] };

/** Убирает undefined-поля, чтобы не слать пустые значения в API. */
function clean(obj: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  );
}

// ── works ────────────────────────────────────────────────────────────
const worksSpec: CollectionSpec = {
  key: "works",
  name: "Работы",
  fields: [
    { key: "title", label: "Заголовок", type: "text", required: true },
    {
      key: "category",
      label: "Категория",
      type: "select",
      required: true,
      options: ["video", "graphic", "web"],
    },
    { key: "year", label: "Год", type: "text", required: true },
    { key: "kind", label: "Тип", type: "text", required: true },
    { key: "summary", label: "Описание", type: "richtext", required: true },
    { key: "cover", label: "Обложка", type: "image" },
    { key: "externalHref", label: "Ссылка", type: "text" },
    { key: "role", label: "Роль студии", type: "text" },
    { key: "description", label: "Абзацы", type: "richtext", multiple: true },
    { key: "gallery", label: "Галерея", type: "image", multiple: true },
    { key: "hasShowcase", label: "Showcase", type: "boolean" },
  ],
};

const worksEntries: EntrySeed[] = works.map((w) => ({
  slug: w.slug,
  data: clean({
    title: w.title,
    category: w.category,
    year: w.year,
    kind: w.kind,
    summary: w.summary,
    cover: w.cover,
    externalHref: w.externalHref,
    role: w.role,
    description: w.description,
    gallery: w.gallery,
    hasShowcase: w.hasShowcase,
  }),
}));

// ── directions ───────────────────────────────────────────────────────
const directionsSpec: CollectionSpec = {
  key: "directions",
  name: "Направления",
  fields: [
    { key: "title", label: "Заголовок", type: "text", required: true },
    { key: "label", label: "Подпись", type: "text", required: true },
    { key: "description", label: "Описание", type: "richtext", required: true },
  ],
};

const directionsEntries: EntrySeed[] = [
  designDirection,
  developmentDirection,
].map((d) => ({
  slug: d.slug,
  data: { title: d.title, label: d.label, description: d.description },
}));

// ── services ─────────────────────────────────────────────────────────
const servicesSpec: CollectionSpec = {
  key: "services",
  name: "Услуги",
  fields: [
    { key: "title", label: "Заголовок", type: "text", required: true },
    {
      key: "directionSlug",
      label: "Направление",
      type: "select",
      required: true,
      options: ["design", "development"],
    },
    {
      key: "subs",
      label: "Подпункты",
      type: "group",
      multiple: true,
      fields: [
        { key: "title", label: "Название", type: "text", required: true },
        { key: "cost", label: "Цена ($)", type: "number" },
      ],
    },
  ],
};

const servicesEntries: EntrySeed[] = [
  ...designServices,
  ...developmentServices,
].map((s, i) => ({
  slug: `${s.directionSlug}-${i}`,
  data: {
    title: s.title,
    directionSlug: s.directionSlug,
    subs: s.subs.map((sub) =>
      clean({ title: sub.title, cost: sub.cost }),
    ),
  },
}));

// ── contacts ─────────────────────────────────────────────────────────
const contactsSpec: CollectionSpec = {
  key: "contacts",
  name: "Контакты",
  fields: [
    { key: "name", label: "Имя", type: "text" },
    { key: "telegramHref", label: "Telegram ссылка", type: "text", required: true },
    { key: "telegramNickname", label: "Telegram ник", type: "text", required: true },
  ],
};

const contactsEntries: EntrySeed[] = [
  { slug: "grich", name: "Grich", c: grichContacts },
  { slug: "fen", name: "Fen", c: fenContacts },
].map(({ slug, name, c }) => ({
  slug,
  data: {
    name,
    telegramHref: c.telegram.href,
    telegramNickname: c.telegram.nickname,
  },
}));

// ── navigation ───────────────────────────────────────────────────────
const navigationSpec: CollectionSpec = {
  key: "navigation",
  name: "Навигация",
  fields: [
    { key: "rootTitle", label: "Лого-текст", type: "text" },
    { key: "rootToId", label: "Лого-якорь", type: "text" },
    {
      key: "items",
      label: "Пункты",
      type: "group",
      multiple: true,
      fields: [
        {
          key: "type",
          label: "Тип",
          type: "select",
          options: ["link", "toId"],
        },
        { key: "title", label: "Заголовок", type: "text", required: true },
        { key: "href", label: "Ссылка", type: "text" },
        { key: "toId", label: "Якорь", type: "text" },
        { key: "rotation", label: "Наклон", type: "number" },
        { key: "pinned", label: "Закреплён", type: "boolean" },
      ],
    },
  ],
};

const navigationEntries: EntrySeed[] = [
  {
    slug: "header",
    data: {
      rootTitle: navigation.root.title,
      rootToId: navigation.root.toId,
      items: navigation.navs.map((n) =>
        clean({
          type: n.type,
          title: n.title,
          href: "href" in n ? n.href : undefined,
          toId: "toId" in n ? n.toId : undefined,
          rotation: n.rotation,
          pinned: n.pinned,
        }),
      ),
    },
  },
];

// ── pages (SEO + контент about) ──────────────────────────────────────
const pagesSpec: CollectionSpec = {
  key: "pages",
  name: "Страницы",
  fields: [
    { key: "metaTitle", label: "Meta title", type: "text" },
    { key: "metaDescription", label: "Meta description", type: "richtext" },
    { key: "canonical", label: "Canonical", type: "text" },
    { key: "ogTitle", label: "OG title", type: "text" },
    { key: "ogDescription", label: "OG description", type: "richtext" },
    { key: "heroWords", label: "Hero-слова", type: "text", multiple: true },
    { key: "intro1", label: "Интро 1", type: "richtext" },
    { key: "intro2", label: "Интро 2", type: "richtext" },
    { key: "aboutP1", label: "О студии 1", type: "richtext" },
    { key: "aboutP2", label: "О студии 2", type: "richtext" },
    {
      key: "principles",
      label: "Принципы",
      type: "group",
      multiple: true,
      fields: [
        { key: "title", label: "Заголовок", type: "text", required: true },
        { key: "text", label: "Текст", type: "richtext", required: true },
      ],
    },
    { key: "uikitBlurb", label: "UI-kit блок", type: "richtext" },
  ],
};

const str = (v: unknown): string | undefined =>
  typeof v === "string" ? v : undefined;

/** Достаёт SEO-поля из Next Metadata-объекта в data страницы. */
function metaToData(meta: {
  title?: unknown;
  description?: unknown;
  alternates?: { canonical?: unknown };
  openGraph?: { title?: unknown; description?: unknown };
}): Record<string, unknown> {
  return clean({
    metaTitle: str(meta.title),
    metaDescription: str(meta.description),
    canonical: str(meta.alternates?.canonical),
    ogTitle: str(meta.openGraph?.title),
    ogDescription: str(meta.openGraph?.description),
  });
}

// Контент /about транскрибирован из views/about/ui/about-page.tsx.
const aboutContent = {
  heroWords: ["БУДУЩЕЕ", "НАЧИНАЕТСЯ", "С", "ФОРМЫ."],
  intro1:
    "«Катюша» — студия дизайна, работающая на стыке смысла и визуального языка. Мы создаём бренды, которые выдерживают время.",
  intro2: "Базируемся в Магнитогорске. Работаем Worldwide.",
  aboutP1:
    "Мы основаны на убеждении, что визуальный язык — это не украшение, а инструмент. Каждый проект начинается с вопроса: что стоит за этим брендом? Какую идею он несёт? Только поняв суть, мы переходим к форме.",
  aboutP2:
    "Студия была основана людьми, влюблёнными в движение и форму. За годы работы мы выработали собственный подход: строгость концепции, свобода исполнения, долговечность результата. Мы не гонимся за трендами — мы создаём решения, которые будут актуальны через десять лет.",
  principles: [
    {
      title: "Смысл",
      text: "Каждое визуальное решение несёт идею. Мы не делаем «красиво ради красоты» — мы ищем суть и строим вокруг неё.",
    },
    {
      title: "Система",
      text: "Бренд — это не логотип, это язык. Мы строим визуальные системы, которые работают в любом контексте и масштабе.",
    },
    {
      title: "Время",
      text: "Хороший дизайн живёт долго. Наши решения не устаревают вместе со следующим трендом — они создаются с расчётом на будущее.",
    },
    {
      title: "Контекст",
      text: "Мы базируемся в Магнитогорске, но работаем worldwide. Локальные корни, глобальный взгляд и понимание разных рынков.",
    },
  ],
  uikitBlurb:
    "У нас есть собственная дизайн-система и библиотека компонентов. Всё, что вы видите на этом сайте — результат нашего UI кита.",
};

const pagesEntries: EntrySeed[] = [
  { slug: "home", data: metaToData(homeMetadata) },
  { slug: "about", data: { ...metaToData(aboutMetadata), ...aboutContent } },
  { slug: "directions", data: metaToData(directionsMetadata) },
  { slug: "directions-design", data: metaToData(designMetadata) },
  { slug: "directions-development", data: metaToData(developmentMetadata) },
  { slug: "portfolio", data: metaToData(portfolioMetadata) },
  { slug: "order", data: metaToData(orderMetadata) },
];

export const seedCollections: CollectionSeed[] = [
  { ...worksSpec, entries: worksEntries },
  { ...directionsSpec, entries: directionsEntries },
  { ...servicesSpec, entries: servicesEntries },
  { ...contactsSpec, entries: contactsEntries },
  { ...navigationSpec, entries: navigationEntries },
  { ...pagesSpec, entries: pagesEntries },
];

export const projectSeed = { name: "Katyusha", slug: "katyusha" };
