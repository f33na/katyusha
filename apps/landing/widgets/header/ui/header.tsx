"use client";

import { useState } from "react";
import { TextedLogo } from "@/shared/ui/logo";
import { Wrapper } from "./wrapper";
import { ButtonLink } from "./button-link";
import { BubbleMenu } from "./bubble-menu";
import { navigation } from "../config/navigation";

const pinned = navigation.navs.filter((nav) => nav.pinned);

export const Header = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <Wrapper>
            <ButtonLink type="toId" toId={navigation.root.toId}>
                <TextedLogo className="hover:underline text-[15px] sm:text-medium-head -tracking-[7%]" />
            </ButtonLink>
            <div className="flex items-center gap-[clamp(14px,2vw,40px)]">
                <nav className="flex items-center gap-[clamp(14px,2vw,40px)]">
                    {pinned.map(({ id, title, ...rest }) => (
                        <ButtonLink
                            key={id}
                            className="hover:underline text-[15px] sm:text-small-head -tracking-[7%]"
                            {...rest}
                        >
                            {title}
                        </ButtonLink>
                    ))}
                </nav>
                <BubbleMenu
                    isOpen={isOpen}
                    onToggle={() => setIsOpen((prev) => !prev)}
                    onClose={() => setIsOpen(false)}
                />
            </div>
        </Wrapper>
    );
};
