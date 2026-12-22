"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

import { cn, SectionContainer } from "@/shared/ui";
import { WithChilrden } from "@/shared/lib/props";

type WrapperProps = WithChilrden & { menuOpen: boolean };

export const Wrapper = ({ children, menuOpen }: WrapperProps) => {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

    return (
        // data-solid: на телефоне blend-шапка сливается с текстом под ней.
        <header
            data-solid={scrolled && !menuOpen ? "" : undefined}
            className={cn("h-12 sm:h-20 top-0 w-full z-50 fixed blend-text")}
        >
            <SectionContainer className="flex-row h-full px-3 sm:px-12.5 items-center justify-between">
                {children}
            </SectionContainer>
        </header>
    );
};
