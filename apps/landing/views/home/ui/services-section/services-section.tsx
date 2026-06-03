import {
    getDirections,
    getServices,
    buildDirectionMap,
    ServicesCarousel,
} from "@/features/services";
import { MotionSection, sectionInViewAnimation } from "@/shared/ui";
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
                <h2 className="sr-only">Услуги</h2>
                <ServicesCarousel directions={directions} services={services} />
            </div>
        </MotionSection>
    );
};
