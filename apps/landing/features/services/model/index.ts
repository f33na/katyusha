import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { getDirections, getServices } from "../api/content";

export { designDirection, designServices } from "./design";
export { developmentDirection, developmentServices } from "./development";
export { getDirections, getServices } from "../api/content";

export type DirectionBundle = { direction: Direction; services: Service[] };
export type DirectionMap = Record<string, DirectionBundle>;

/** Группирует услуги по направлениям в порядке `directions`. */
export const buildDirectionMap = (
    directions: Direction[],
    services: Service[],
): DirectionMap =>
    Object.fromEntries(
        directions.map((direction) => [
            direction.slug,
            {
                direction,
                services: services.filter(
                    (s) => s.directionSlug === direction.slug,
                ),
            },
        ]),
    );

/** Все направления (CRM или статический фолбэк). */
export const getAllDirections = (): Promise<Direction[]> => getDirections();

/** Все услуги (CRM или статический фолбэк). */
export const getAllServices = (): Promise<Service[]> => getServices();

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
