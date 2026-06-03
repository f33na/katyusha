import type { Metadata } from "next";
import { fetchPublishedEntries } from "./index";

export type PageData = Record<string, unknown>;

/** data записи коллекции `pages` по slug, либо null (нет CRM / нет записи). */
export async function getPage(slug: string): Promise<PageData | null> {
  const remote = await fetchPublishedEntries("pages");
  if (!remote) return null;
  const entry = remote.find((e) => e.slug === slug);
  return entry ? entry.data : null;
}

const s = (v: unknown): string | undefined =>
  typeof v === "string" && v ? v : undefined;

/**
 * Накладывает SEO из CRM (коллекция `pages`) поверх статических метаданных.
 * Без CRM/записи возвращает base без изменений → страницы остаются статикой.
 */
export async function withPageMeta(
  slug: string,
  base: Metadata,
): Promise<Metadata> {
  const data = await getPage(slug);
  if (!data) return base;
  return {
    ...base,
    title: s(data.metaTitle) ?? base.title,
    description: s(data.metaDescription) ?? base.description,
    alternates: {
      ...base.alternates,
      canonical: s(data.canonical) ?? base.alternates?.canonical,
    },
    openGraph: {
      ...base.openGraph,
      title: s(data.ogTitle) ?? base.openGraph?.title,
      description: s(data.ogDescription) ?? base.openGraph?.description,
    },
  };
}
