import type { Entry } from "@katyusha/model";
import type { Direction, DirectionSlug } from "@/entities/direction";
import type { Service, ServiceSub } from "@/entities/service";
import { fetchPublishedEntries } from "@/shared/api";
import { designDirection, designServices } from "../model/design";
import {
    developmentDirection,
    developmentServices,
} from "../model/development";

const staticDirections: Direction[] = [designDirection, developmentDirection];
const staticServices: Service[] = [...designServices, ...developmentServices];

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number | undefined => {
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) {
        return Number(v);
    }
    return undefined;
};

/** Запись CRM-коллекции `directions` → доменная модель Direction. */
function toDirection(entry: Entry): Direction {
    const d = entry.data;
    return {
        slug: (entry.slug ?? str(d.slug)) as DirectionSlug,
        title: str(d.title),
        label: str(d.label),
        description: str(d.description),
    };
}

function toSub(raw: unknown, index: number): ServiceSub {
    const o =
        raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
    return { id: index, title: str(o.title), cost: num(o.cost) };
}

/** Запись CRM-коллекции `services` → доменная модель Service. */
function toService(entry: Entry, index: number): Service {
    const d = entry.data;
    const subs = Array.isArray(d.subs) ? d.subs.map(toSub) : [];
    return {
        id: index,
        title: str(d.title),
        directionSlug: str(d.directionSlug),
        subs,
    };
}

/** Направления из CRM (если контент-API настроен и доступен), иначе статика. */
export async function getDirections(): Promise<Direction[]> {
    const remote = await fetchPublishedEntries("directions");
    if (!remote || remote.length === 0) return staticDirections;
    return remote.map(toDirection);
}

/** Услуги из CRM (если контент-API настроен и доступен), иначе статика. */
export async function getServices(): Promise<Service[]> {
    const remote = await fetchPublishedEntries("services");
    if (!remote || remote.length === 0) return staticServices;
    return remote.map(toService);
}
