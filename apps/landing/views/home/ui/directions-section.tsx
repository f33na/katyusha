import { getDirectionMap } from "@/features/services";
import { DirectionCard } from "@/entities/direction";
import {
    MotionSection,
    reveal,
    revealItem,
    Tilt,
} from "@/shared/ui";
import * as m from "motion/react-client";
import { SectionHeading } from "./section-heading";

export const DirectionsSection = async () => {
    const directionMap = await getDirectionMap();
    const bundles = Object.values(directionMap);

    return (
        <MotionSection
            id="directions"
            containerClassName="gap-7.5 sm:gap-20"
            {...reveal}
        >
            <SectionHeading>НАПРАВЛЕНИЯ</SectionHeading>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {bundles.map(({ direction, services }) => {
                    const subCount = services.flatMap((s) => s.subs).length;
                    return (
                        <m.li key={direction.slug} {...revealItem}>
                            <Tilt className="h-full">
                                <DirectionCard
                                    direction={direction}
                                    serviceCount={subCount}
                                    href={`/directions/${direction.slug}`}
                                    className="h-full transform-3d *:transition-[translate,color] *:duration-300 motion-safe:hover:*:translate-z-6"
                                />
                            </Tilt>
                        </m.li>
                    );
                })}
            </ul>
        </MotionSection>
    );
};
