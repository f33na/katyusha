import {
    allServices,
    ServicesList,
    ServicesCounter,
} from "@/features/services";
import {
    MotionExtraLargeHead,
    MotionSection,
    sectionInViewAnimation,
    textInViewAnimation,
} from "@/shared/ui";

export const ServicesSection = () => {
    return (
        <MotionSection
            containerClassName="gap-7.5 sm:gap-20"
            id="services"
            {...sectionInViewAnimation}
        >
            <MotionExtraLargeHead
                tag="h2"
                className="flex justify-between"
                {...textInViewAnimation}
            >
                УСЛУГИ
                <ServicesCounter services={allServices} />
            </MotionExtraLargeHead>
            <ServicesList services={allServices} />
        </MotionSection>
    );
};
