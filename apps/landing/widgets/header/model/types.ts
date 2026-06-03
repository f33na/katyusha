/** Пункт навигации — дискриминированный союз по type (link / toId). */
export type NavItem = (
  | { type: "link"; href: string }
  | { type: "toId"; toId: string }
) & {
  id: number;
  title: string;
  rotation: number;
  pinned: boolean;
};

export type Navigation = {
  root: { toId: string; title: string };
  navs: NavItem[];
};
