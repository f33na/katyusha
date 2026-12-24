import {
    getDirections,
    getServices,
    buildDirectionMap,
    ServicesCarousel,
} from "@/features/services";
import { MotionSection, reveal, revealItem } from "@/shared/ui";
import * as m from "motion/react-client";
import { SectionHeading } from "../section-heading";
import { ServicesMobile } from "./services-mobile";

export const ServicesSection = async () => {
    const [directions, services] = await Promise.all([
        getDirections(),
        getServices(),
    ]);
    const directionMap = buildDirectionMap(directions, services);

    return (
        <MotionSection
            containerClassName="gap-5 sm:gap-10"
            id="services"
            {...reveal}
        >
            {/* Телефон: переключатель направлений + таблица услуг */}
            <m.div {...revealItem} className="sm:hidden">
                <ServicesMobile
                    directions={directions}
                    directionMap={directionMap}
                />
            </m.div>

            {/* Десктоп: круговой веер услуг */}
            <m.div {...revealItem} className="hidden sm:block">
                <SectionHeading className="mb-10">УСЛУГИ</SectionHeading>
                <ServicesCarousel directions={directions} services={services} />
            </m.div>
        </MotionSection>
    );
};
