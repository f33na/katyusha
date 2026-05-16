"use client";

import { cn, SectionContainer, SectionWithoutContainer } from "@/shared/ui";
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

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <>
            <div
                className={cn(
                    "fixed top-0 left-0 h-12 sm:h-20 duration-500 z-50 w-full",
                    {
                        "bg-primary": isPaged,
                        "bg-transparent!": !isPaged,
                    }
                )}
            />
            <header
                className={cn(
                    "h-12 sm:h-20 top-0 w-full duration-500 bg-transparent z-50 blend-text fixed"
                )}
            >
                <SectionContainer className="flex-row h-full px-3 sm:px-12.5 items-center justify-between">
                    {children}
                </SectionContainer>
            </header>
        </>
    );
};

