"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { TextedLogo } from "@/shared/ui/logo";
import { Wrapper } from "./wrapper";
import { ButtonLink } from "./button-link";
import { BubbleMenu } from "./bubble-menu";
import type { Navigation } from "../model/types";

export const Header = ({ navigation }: { navigation: Navigation }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    // Кнопка «назад» меняет маршрут мимо onClose: меню не должно остаться открытым.
    const pathname = usePathname();
    const [openedOn, setOpenedOn] = useState(pathname);
    if (openedOn !== pathname) {
        setOpenedOn(pathname);
        setIsOpen(false);
    }
    const pinned = navigation.navs.filter((nav) => nav.pinned);

    return (
        <Wrapper menuOpen={isOpen}>
            <ButtonLink type="toId" toId={navigation.root.toId} className="tap">
                <TextedLogo className="hover:underline text-[15px] sm:text-medium-head -tracking-[7%]" />
            </ButtonLink>
            <div className="flex items-center gap-[clamp(14px,2vw,40px)]">
                <nav className="flex items-center gap-[clamp(14px,2vw,40px)]">
                    {pinned.map(({ id, title, ...rest }) => (
                        <ButtonLink
                            key={id}
                            className="tap hover:underline text-[15px] sm:text-small-head -tracking-[7%]"
                            {...rest}
                        >
                            {title}
                        </ButtonLink>
                    ))}
                </nav>
                <BubbleMenu
                    navs={navigation.navs}
                    isOpen={isOpen}
                    onToggle={() => setIsOpen((prev) => !prev)}
                    onClose={() => setIsOpen(false)}
                />
            </div>
        </Wrapper>
    );
};
