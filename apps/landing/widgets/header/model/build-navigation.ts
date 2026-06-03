import { navigation as staticNavigation } from "../config/navigation";
import type { NavItem, Navigation } from "./types";

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

/** Сырой пункт (из CRM data или статического конфига) → NavItem. */
function toNavItem(raw: unknown, id: number): NavItem {
  const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const base = {
    id,
    title: str(o.title),
    rotation: num(o.rotation),
    pinned: Boolean(o.pinned),
  };
  return o.type === "toId"
    ? { ...base, type: "toId", toId: str(o.toId) }
    : { ...base, type: "link", href: str(o.href) };
}

/** Чистая сборка Navigation из произвольных items + root (без next/headers). */
export function buildNavigation(
  rootTitle: unknown,
  rootToId: unknown,
  items: unknown[],
): Navigation {
  return {
    root: { title: str(rootTitle), toId: str(rootToId) },
    navs: items.map(toNavItem),
  };
}

/** Статический фолбэк, приведённый к модели Navigation. */
export const fallbackNavigation: Navigation = buildNavigation(
  staticNavigation.root.title,
  staticNavigation.root.toId,
  [...staticNavigation.navs],
);
