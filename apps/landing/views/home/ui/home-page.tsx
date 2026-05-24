import { Page } from "@/widgets/page";
import { HeroSection } from "./hero-section";
import { BeingFormSection } from "./being-form-section";
import { DirectionsSection } from "./directions-section";
import { ServicesSection } from "./services-section/services-section";
import { PortfolioSection } from "./portfolio-section/portfolio-section";
import { OrderSection } from "./order-section";

export const HomePage = () => {
    return (
        <Page className="gap-15 sm:gap-40 sm:pb-20 pb-7.5">
            <HeroSection />
            <BeingFormSection />
            <DirectionsSection />
            <ServicesSection />
            <PortfolioSection />
            <OrderSection />
        </Page>
    );
};

