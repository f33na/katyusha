import type { Service } from "@/entities/service";

/** «от N $» по самой дешёвой позиции категории, иначе «по запросу». */
export const priceLabel = (service: Service): string => {
    const costs = service.subs
        .map(({ cost }) => cost)
        .filter((cost): cost is number => typeof cost === "number");
    return costs.length ? `от ${Math.min(...costs)} $` : "по запросу";
};
