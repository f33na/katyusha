"use client";

import {
    MotionLargeHead,
    SectionContainer,
    SectionWithoutContainer,
    textOnceStaticAnimation,
} from "@/shared/ui";
import { HeroVideo, type HeroVideoSource } from "@/shared/ui/hero-video";

// Browsers take the first source that matches. Phones get a 720p file; desktops get AV1, then H.264.
const HERO_SOURCES: HeroVideoSource[] = [
    { src: "/video/hero-720.mp4", type: "video/mp4", media: "(max-width: 768px)" },
    { src: "/video/hero-1080-av1.mp4", type: 'video/mp4; codecs="av01.0.08M.08"' },
    { src: "/video/hero-1080.mp4", type: "video/mp4" },
];

export const HeroSection = () => {
    return (
        <SectionWithoutContainer asScreen id="hero" className="relative">
            <HeroVideo
                sources={HERO_SOURCES}
                poster="/video/hero-poster.jpg"
                label="Кадр из видео-эдита студии Katyusha: парень в куртке на улице, плёночный VHS-эффект"
                className="absolute"
            />
            <SectionContainer className="justify-end">
                <MotionLargeHead
                    className="blend-text flex pb-3"
                    tag="h1"
                    {...textOnceStaticAnimation}
                >
                    Студия веб-дизайна. Based in Magnitogorsk
                </MotionLargeHead>
            </SectionContainer>
        </SectionWithoutContainer>
    );
};

