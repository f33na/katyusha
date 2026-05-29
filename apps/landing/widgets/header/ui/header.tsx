"use client";

import { useState } from "react";
import { TextedLogo } from "@/shared/ui/logo";
import { Wrapper } from "./wrapper";
import { ButtonLink } from "./button-link";
import { MobileNav } from "./mobile-nav";
import { navigation } from "../config/navigation";

export const Header = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <>
            <Wrapper>
                <ButtonLink type="toId" toId={navigation.root.toId}>
                    <TextedLogo className="hover:underline text-[15px] sm:text-medium-head -tracking-[7%]" />
                </ButtonLink>
                <nav className="gap-[clamp(10px,2vw,40px)] hidden md:flex">
                    {navigation.navs.map(({ id, title, ...rest }) => (
                        <ButtonLink
                            key={id}
                            className="hover:underline text-small-head -tracking-[7%]"
                            {...rest}
                        >
                            {title}
                        </ButtonLink>
                    ))}
                </nav>
                <button
                    onClick={() => setIsOpen(true)}
                    aria-label="Открыть навигацию"
                    aria-expanded={isOpen}
                    aria-controls="mobile-nav"
                    className="block md:hidden hover:underline text-[15px] sm:text-small-head -tracking-[7%]"
                >
                    меню
                </button>
            </Wrapper>
            <MobileNav isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};
