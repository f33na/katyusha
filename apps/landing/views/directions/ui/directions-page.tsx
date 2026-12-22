import { getDirectionMap } from "@/features/services";
import { DirectionCard } from "@/entities/direction";
import { Page } from "@/widgets/page";
import { DirectionsSchema } from "../lib/schema";
import {
    ExtraLargeHead,
    Section,
    Text,
} from "@/shared/ui";

export const DirectionsPage = async () => {
    const directionMap = await getDirectionMap();
    const bundles = Object.values(directionMap);

    return (
        <Page className="gap-15 sm:gap-40 pb-20">
            <DirectionsSchema />
            <Section containerClassName="pt-32 sm:pt-40 gap-7.5 sm:gap-20">
                <div className="flex flex-col gap-4 sm:gap-7.5">
                    <ExtraLargeHead tag="h1">НАПРАВЛЕНИЯ</ExtraLargeHead>
                    <Text className="text-hint max-w-xl">
                        Студия Katуusha работает в двух направлениях: дизайн и
                        разработка. Каждое — полный цикл от идеи до результата.
                    </Text>
                </div>
                {/* The cards use h3; this keeps the outline h1 → h2 → h3. */}
                <h2 className="sr-only">Направления студии</h2>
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
            </Section>
        </Page>
    );
};
