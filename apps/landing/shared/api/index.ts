import { draftMode } from "next/headers";
import type { Entry } from "@katyusha/model";
import {
  CONTENT_API_URL,
  CONTENT_PROJECT,
  CONTENT_PREVIEW_TOKEN,
} from "@/shared/config";

const REVALIDATE = 300; // секунд: ISR-кэш контента из CRM

/**
 * Токен превью — только если CONTENT_PREVIEW_TOKEN задан И включён draftMode.
 * Без токена в окружении draftMode не вызывается → страницы остаются SSG.
 */
async function previewToken(): Promise<string | null> {
  if (!CONTENT_PREVIEW_TOKEN) return null;
  try {
    const { isEnabled } = await draftMode();
    return isEnabled ? CONTENT_PREVIEW_TOKEN : null;
  } catch {
    return null;
  }
}

/**
 * Тянет записи коллекции из CRM (public read-only API). По умолчанию — только
 * опубликованные (ISR-кэш). В режиме превью добавляет ?preview=<token> и читает
 * без кэша (черновики). Возвращает null, если контент-API не настроен или
 * недоступен — вызывающий код падает на статический фолбэк.
 */
export async function fetchPublishedEntries(
  collectionKey: string,
): Promise<Entry[] | null> {
  if (!CONTENT_API_URL) return null;

  const token = await previewToken();
  const query = token ? `?preview=${encodeURIComponent(token)}` : "";
  const init: RequestInit = token
    ? { cache: "no-store" }
    : { next: { revalidate: REVALIDATE } };

  try {
    const res = await fetch(
      `${CONTENT_API_URL}/public/${CONTENT_PROJECT}/${collectionKey}${query}`,
      init,
    );
    if (!res.ok) return null;
    return (await res.json()) as Entry[];
  } catch {
    return null;
  }
}
