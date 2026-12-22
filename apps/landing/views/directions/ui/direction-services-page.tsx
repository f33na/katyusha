import { notFound } from "next/navigation";
import type { DirectionSlug } from "@/entities/direction";
import { getDirectionBundle, ServicesList } from "@/features/services";
import { Page } from "@/widgets/page";
import { ExtraLargeHead, LargeHead, Section, SmallHead, Text } from "@/shared/ui";
import Link from "next/link";
import { DirectionServicesSchema } from "../lib/schema";

type DirectionServicesPageProps = {
    slug: DirectionSlug;
};

export const DirectionServicesPage = async ({
    slug,
}: DirectionServicesPageProps) => {
    const bundle = await getDirectionBundle(slug);
    if (!bundle) notFound();
    const { direction, services } = bundle;
    const totalSubs = services.flatMap((s) => s.subs).length;

    return (
        <Page className="pb-20">
            <DirectionServicesSchema direction={direction} services={services} />
            <Section containerClassName="pt-32 sm:pt-40 gap-7.5 sm:gap-20">
                <div className="flex flex-col gap-4 sm:gap-7.5">
                    <div className="flex items-start justify-between">
                        <Link
                            href="/directions"
                            className="text-hint hover:underline text-mb-common sm:text-common"
                        >
                            ← направления
                        </Link>
                        <SmallHead tag="p" className="text-hint">{totalSubs} услуг</SmallHead>
                    </div>
                    <ExtraLargeHead tag="h1">{direction.title}</ExtraLargeHead>
                    <Text className="text-hint max-w-xl">{direction.description}</Text>
                </div>
                {/* The list uses h3 for each service; this keeps the outline h1 → h2 → h3. */}
                <h2 className="sr-only">Услуги и цены</h2>
                <ServicesList services={services} />
                <div className="pt-10 sm:pt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <LargeHead tag="p">
                        ГОТОВЫ
                        <br />
                        НАЧАТЬ?
                    </LargeHead>
                    <Link
                        href="/order"
                        target="_blank"
                        rel="opener"
                        className="hover:underline text-mb-small-head sm:text-small-head font-normal leading-tight -tracking-[5%]"
                    >
                        ЗАКАЗАТЬ →
                    </Link>
                </div>
            </Section>
        </Page>
    );
};
