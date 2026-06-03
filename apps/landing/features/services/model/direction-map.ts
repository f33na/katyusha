import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";

// Чистый модуль (без серверных импортов) — безопасен в client-бандле.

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
