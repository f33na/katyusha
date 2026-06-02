import type { ComponentType } from "react";
import type { Metadata } from "next";
import { KatyushaSiteShowcase } from "./katyusha-site";
import { katyushaSiteMetadata } from "./katyusha-site/metadata";

/**
 * Реестр самописных showcase-страниц.
 *
 * Чтобы у работы была отдельная страница вместо базового шаблона:
 *  1) поставь `hasShowcase: true` в features/portfolio/model/works
 *  2) добавь сюда запись `<slug>: { Component, metadata }`
 */
export type ShowcaseEntry = {
    Component: ComponentType;
    metadata: Metadata;
};

export const showcaseRegistry: Record<string, ShowcaseEntry> = {
    "katyusha-site": {
        Component: KatyushaSiteShowcase,
        metadata: katyushaSiteMetadata,
    },
};

export const getShowcase = (slug: string): ShowcaseEntry | undefined =>
    showcaseRegistry[slug];
