import type { Metadata } from "next";

// A hidden route: noindex here, and app/robots.ts disallows /mar as well.
export const marMetadata: Metadata = {
    title: "♥",
    robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
    },
};
