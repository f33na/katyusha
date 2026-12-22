"use client";

import {
    LargeHead,
    SectionContainer,
    SectionWithoutContainer,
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
        <SectionWithoutContainer asScreen id="hero" className="relative min-h-svh">
            <HeroVideo sources={HERO_SOURCES} poster="/video/hero-poster.jpg" className="absolute" />
            {/* На телефоне blend-заголовок тонет в ярких кадрах: даём ему тень снизу. */}
            <SectionContainer className="hero-scrim relative justify-end">
                {/* LCP: текст виден с первого кадра, анимируется только сдвиг. */}
                <LargeHead className="hero-title hero-enter blend-text flex pb-3" tag="h1">
                    Студия веб-дизайна. Based in Magnitogorsk
                </LargeHead>
            </SectionContainer>
        </SectionWithoutContainer>
    );
};

