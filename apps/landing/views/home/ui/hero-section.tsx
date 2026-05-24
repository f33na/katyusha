"use client";

import {
    MotionLargeHead,
    SectionContainer,
    SectionWithoutContainer,
    textOnceStaticAnimation,
} from "@/shared/ui";
import { HeroVideo } from "@/shared/ui/hero-video";

export const HeroSection = () => {
    return (
        <SectionWithoutContainer asScreen id="hero" className="relative">
            <HeroVideo src="/video/main.mp4" className="absolute" />
            <SectionContainer className="justify-end">
                <MotionLargeHead
                    className="blend-text flex pb-3"
                    tag="h1"
                    {...textOnceStaticAnimation}
                >
                    Студия веб дизайна. Based in Magnitogorsk
                </MotionLargeHead>
            </SectionContainer>
        </SectionWithoutContainer>
    );
};

