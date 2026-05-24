"use client";

import {
    MotionLargeHead,
    SectionContainer,
    SectionWithoutContainer,
    textOnceStaticAnimation,
    Video,
} from "@/shared/ui";

export const HeroSection = () => {
    return (
        <SectionWithoutContainer asScreen id="hero" className="relative">
            <Video src="/video/main.mp4" className="absolute" />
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

