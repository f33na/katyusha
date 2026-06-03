import { getDirectionMap } from "@/features/services";
import { DirectionCard } from "@/entities/direction";
import {
    MotionExtraLargeHead,
    MotionSection,
    sectionInViewAnimation,
    textInViewAnimation,
} from "@/shared/ui";

export const DirectionsSection = async () => {
    const directionMap = await getDirectionMap();
    const bundles = Object.values(directionMap);

    return (
        <MotionSection
            id="directions"
            containerClassName="gap-7.5 sm:gap-20"
            {...sectionInViewAnimation}
        >
            <MotionExtraLargeHead tag="h2" {...textInViewAnimation}>
                НАПРАВЛЕНИЯ
            </MotionExtraLargeHead>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {bundles.map(({ direction, services }) => {
                    const subCount = services.flatMap((s) => s.subs).length;
                    return (
                        <li key={direction.slug}>
                            <DirectionCard
                                direction={direction}
                                serviceCount={subCount}
                                href={`/directions/${direction.slug}`}
                                className="h-full"
                            />
                        </li>
                    );
                })}
            </ul>
        </MotionSection>
    );
};
