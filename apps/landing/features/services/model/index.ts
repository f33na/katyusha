import type { DirectionSlug } from "@/entities/direction";
import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { designDirection, designServices } from "./design";
import { developmentDirection, developmentServices } from "./development";

export { designDirection, designServices } from "./design";
export { developmentDirection, developmentServices } from "./development";

export const allDirections: Direction[] = [designDirection, developmentDirection];

export const allServices: Service[] = [...designServices, ...developmentServices];

type DirectionBundle = { direction: Direction; services: Service[] };

export const directionMap: Record<DirectionSlug, DirectionBundle> = {
    design: { direction: designDirection, services: designServices },
    development: { direction: developmentDirection, services: developmentServices },
};

export const getDirectionBundle = (slug: DirectionSlug): DirectionBundle =>
    directionMap[slug];
