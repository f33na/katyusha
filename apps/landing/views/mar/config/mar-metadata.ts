import { Metadata } from "next";

// Скрытый маршрут — не индексируется (дублирует disallow из app/robots.ts).
export const marMetadata: Metadata = {
    title: "♥",
    robots: { index: false, follow: false },
};
