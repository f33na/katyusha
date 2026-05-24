"use client";

import { cn, SectionContainer } from "@/shared/ui";
import { useEffect, useState } from "react";
import { WithChilrden } from "@/shared/lib/props";
import { isClient } from "@/shared/lib/is";

export const Wrapper = ({ children }: WithChilrden) => {
    const [isPaged, setIsPaged] = useState<boolean>(() => {
        if (isClient()) {
            return window.scrollY + 80 > window.innerHeight;
        }
        return false;
    });

    const onScroll = () => setIsPaged(window.scrollY + 80 > window.innerHeight);

    useEffect(() => {
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "h-12 sm:h-20 top-0 w-full z-50 fixed transition-colors duration-500",
                isPaged ? "bg-primary text-sub" : "blend-text",
            )}
        >
            <SectionContainer className="flex-row h-full px-3 sm:px-12.5 items-center justify-between">
                {children}
            </SectionContainer>
        </header>
    );
};
