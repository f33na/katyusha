import { fetchPublishedEntries } from "@/shared/api";
import { buildNavigation, fallbackNavigation } from "../model/build-navigation";
import type { Navigation } from "../model/types";

/** Навигация хедера из CRM (коллекция navigation, slug=header), иначе фолбэк. */
export async function getNavigation(): Promise<Navigation> {
  const remote = await fetchPublishedEntries("navigation");
  const header = remote?.find((e) => e.slug === "header");
  if (!header) return fallbackNavigation;
  const d = header.data;
  const items = Array.isArray(d.items) ? d.items : [];
  if (items.length === 0) return fallbackNavigation;
  return buildNavigation(d.rootTitle, d.rootToId, items);
}
