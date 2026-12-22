import type { DirectionSlug } from "@/entities/direction";
import { getDirectionBundle } from "@/features/services";
import { renderOgImage } from "@/shared/lib/og";

/** Preview of /directions/[slug]: the direction, its service count and the lowest price. */
export const directionOgImage = async (slug: DirectionSlug) => {
    const bundle = await getDirectionBundle(slug);
    if (!bundle) throw new Error(`No direction "${slug}" for the Open Graph image`);
    const subs = bundle.services.flatMap((service) => service.subs);
    const costs = subs.flatMap((sub) => (sub.cost === undefined ? [] : [sub.cost]));
    const price = costs.length ? ` · от ${Math.min(...costs)} $` : "";
    return renderOgImage({
        eyebrow: "направление",
        title: bundle.direction.title,
        subtitle: `${subs.length} услуг${price}`,
    });
};
