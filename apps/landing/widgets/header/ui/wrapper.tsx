"use client";

import { cn, SectionContainer } from "@/shared/ui";
import { WithChilrden } from "@/shared/lib/props";

type WrapperProps = WithChilrden;

export const Wrapper = ({ children }: WrapperProps) => {
    return (
        <header className={cn("h-12 sm:h-20 top-0 w-full z-50 fixed blend-text")}>
            <SectionContainer className="flex-row h-full px-3 sm:px-12.5 items-center justify-between">
                {children}
            </SectionContainer>
        </header>
    );
};
