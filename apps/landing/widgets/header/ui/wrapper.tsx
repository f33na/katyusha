"use client";

import { cn, SectionContainer } from "@/shared/ui";
import { useEffect, useState } from "react";
import { WithChilrden } from "@/shared/lib/props";
import { isClient } from "@/shared/lib/is";

type WrapperProps = WithChilrden & { transparent?: boolean };

export const Wrapper = ({ children, transparent = false }: WrapperProps) => {
    const [isPaged, setIsPaged] = useState<boolean>(true);

    const onScroll = () => setIsPaged(window.scrollY + 80 > window.innerHeight);

    useEffect(() => {
        if (!transparent) {
            setIsPaged(true);
            return;
        }
        setIsPaged(window.scrollY + 80 > window.innerHeight);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, [transparent]);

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
