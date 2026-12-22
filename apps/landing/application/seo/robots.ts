import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_HOST, SITE_URL } from "@/shared/config";

/** Paths that must stay out of search: the hidden /mar route, the team UI kit, API. */
const PRIVATE_PATHS = ["/mar", "/mar/", "/about/uikit", "/api/"];

// Temporary mirrors (sslip.io, nip.io) serve the same build. They block the whole site,
// so the mirror never competes with the main domain. Only these hosts are matched:
// a proxy that rewrites Host to an internal name must not hide production.
const MIRROR_HOST = /(^|\.)(sslip|nip)\.io(:\d+)?$/i;

const requestHost = async (): Promise<string> => {
    const list = await headers();
    const forwarded = list.get("x-forwarded-host")?.split(",")[0]?.trim();
    return forwarded || list.get("host") || SITE_HOST;
};

export const robots = async (): Promise<MetadataRoute.Robots> => {
    const host = await requestHost();
    if (host !== SITE_HOST && MIRROR_HOST.test(host)) {
        return { rules: { userAgent: "*", disallow: "/" } };
    }

    return {
        rules: [{ userAgent: "*", allow: "/", disallow: PRIVATE_PATHS }],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
};
