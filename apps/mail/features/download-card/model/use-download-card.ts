"use client";

import { CardInstance } from "@/entities/business-card";

export function useDownloadCard(instance: CardInstance | null) {
    function downloadPdf() {
        console.log("TODO: implement pdf export", instance);
    }

    function downloadPng() {
        console.log("TODO: implement png export", instance);
    }

    return { downloadPdf, downloadPng };
}
