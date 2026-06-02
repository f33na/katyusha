export const SITE_URL = "https://katyusha.com";
export const SITE_NAME = "Katyusha";

export const workUrl = (slug: string) => `${SITE_URL}/portfolio/${slug}`;
export const absolute = (path: string) =>
    path.startsWith("http") ? path : `${SITE_URL}${path}`;
