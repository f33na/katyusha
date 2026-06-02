import { MetadataRoute } from "next";
import { allWorks } from "@/features/portfolio";

const BASE = "https://katyusha.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const workRoutes: MetadataRoute.Sitemap = allWorks.map((work) => ({
        url: `${BASE}/portfolio/${work.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: work.hasShowcase ? 0.8 : 0.6,
    }));

    return [
        {
            url: BASE,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${BASE}/about`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE}/directions`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE}/directions/design`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE}/directions/development`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE}/portfolio`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        ...workRoutes,
        {
            url: `${BASE}/order`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
    ];
}
