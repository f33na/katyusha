import { ServicesCarousel } from "@/features/services";
import { MotionSection, sectionInViewAnimation } from "@/shared/ui";

export const ServicesSection = () => {
    return (
        <MotionSection id="services" {...sectionInViewAnimation}>
            <h2 className="sr-only">Услуги</h2>
            <ServicesCarousel />
        </MotionSection>
    );
};
