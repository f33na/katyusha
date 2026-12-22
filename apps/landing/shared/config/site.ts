const DEFAULT_SITE_URL = "https://katyusha.team";

/**
 * The production origin. Canonical, Open Graph and sitemap URLs use it, so a mirror
 * (for example the sslip.io host) never competes with the main domain in search.
 * A wrong value fails the build instead of shipping broken canonical links.
 */
const parseSiteUrl = (raw: string | undefined): string => {
    const value = raw?.trim() || DEFAULT_SITE_URL;
    let url: URL;
    try {
        url = new URL(value);
    } catch (cause) {
        throw new Error(`SITE_URL is not a valid URL: "${value}"`, { cause });
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") {
        throw new Error(`SITE_URL must use http or https: "${value}"`);
    }
    return url.origin;
};

const optional = (raw: string | undefined): string | undefined =>
    raw?.trim() || undefined;

/** Origin without a trailing slash, e.g. `https://katyusha.team`. */
export const SITE_URL = parseSiteUrl(process.env.SITE_URL);
export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "Katyusha";
export const SITE_LOCALE = "ru_RU";
export const SITE_LANGUAGE = "ru";

/** Verification codes from Google Search Console and Yandex Webmaster. */
export const SITE_VERIFICATION = {
    google: optional(process.env.GOOGLE_SITE_VERIFICATION),
    yandex: optional(process.env.YANDEX_VERIFICATION),
};

/** `/portfolio` → `https://katyusha.team/portfolio`; an absolute URL stays as it is. */
export const absoluteUrl = (path: string): string =>
    /^https?:\/\//.test(path)
        ? path
        : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
