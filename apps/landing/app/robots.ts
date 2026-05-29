import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/order", "/mar/", "/about/uikit"],
        },
        sitemap: "https://katyusha.com/sitemap.xml",
    };
}
