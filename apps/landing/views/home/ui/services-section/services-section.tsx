import {
    getDirections,
    getServices,
    buildDirectionMap,
    ServicesCarousel,
} from "@/features/services";
import { MotionSection, sectionInViewAnimation } from "@/shared/ui";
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
            {...sectionInViewAnimation}
        >
            {/* Телефон: переключатель направлений + таблица услуг */}
            <ServicesMobile directions={directions} directionMap={directionMap} />

            {/* Десктоп: круговой веер услуг */}
            <div className="hidden sm:block">
                <SectionHeading className="mb-10">УСЛУГИ</SectionHeading>
                <ServicesCarousel directions={directions} services={services} />
            </div>
        </MotionSection>
    );
};
