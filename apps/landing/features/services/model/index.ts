import type { DirectionSlug } from "@/entities/direction";
import { getDirections, getServices } from "../api/content";
import { buildDirectionMap, type DirectionBundle, type DirectionMap } from "./direction-map";

export { designDirection, designServices } from "./design";
export { developmentDirection, developmentServices } from "./development";
export { getDirections, getServices } from "../api/content";
export { buildDirectionMap } from "./direction-map";
export type { DirectionBundle, DirectionMap } from "./direction-map";

/** Все направления (CRM или статический фолбэк). */
export const getAllDirections = (): Promise<DirectionBundle["direction"][]> =>
    getDirections();

/** Все услуги (CRM или статический фолбэк). */
export const getAllServices = (): Promise<DirectionBundle["services"]> =>
    getServices();

/** Направления + услуги, сгруппированные в `DirectionMap`. */
export const getDirectionMap = async (): Promise<DirectionMap> => {
    const [directions, services] = await Promise.all([
        getDirections(),
        getServices(),
    ]);
    return buildDirectionMap(directions, services);
};

/** Направление + его услуги по слагу (CRM или статика). */
export const getDirectionBundle = async (
    slug: DirectionSlug,
): Promise<DirectionBundle | undefined> => {
    const [directions, services] = await Promise.all([
        getDirections(),
        getServices(),
    ]);
    const direction = directions.find((d) => d.slug === slug);
    if (!direction) return undefined;
    return {
        direction,
        services: services.filter((s) => s.directionSlug === slug),
    };
};
