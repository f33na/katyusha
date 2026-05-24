"use client";

import * as m from "motion/react-client";
import { TextedLogo } from "@/shared/ui/logo";
import { Wrapper } from "./wrapper";
import { ButtonLink } from "./button-link";
import { navigation } from "../config/navigation";
import { ToButton } from "@/shared/lib/nav";
import { cn } from "@/shared/ui";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Header = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const isHome = usePathname() === "/";

    const handleOpen = () => {
        setIsOpen(true);
    };
    const handleClose = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) handleClose();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [isOpen]);

    return (
        <>
            <Wrapper transparent={isHome}>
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
                    onClick={handleOpen}
                    aria-label="Открыть навигацию"
                    aria-expanded={isOpen}
                    aria-controls="mobile-nav"
                    className="block md:hidden hover:underline text-[15px] sm:text-small-head -tracking-[7%]"
                >
                    меню
                </button>
            </Wrapper>
            <m.nav
                id="mobile-nav"
                className="fixed z-50 left-0 top-0 w-full h-screen bg-accent mix-blend-normal px-3 flex gap-10 flex-col justify-center items-start"
                transition={{ duration: 0.4 }}
                initial={false}
                animate={{ x: !isOpen ? "100vw" : 0, opacity: Number(isOpen) }}
            >
                {navigation.navs.map((nav) => {
                    const baseClass = cn(
                        "text-[45px] text-start font-normal leading-tight -tracking-[5%]",
                        nav.id === 0 && "pt-10",
                        nav.id + 1 === navigation.navs.length
                            ? "text-sub"
                            : "text-primary",
                    );
                    if (nav.type === "link") {
                        return (
                            <Link
                                key={nav.id}
                                href={nav.href}
                                onClick={handleClose}
                                className={baseClass}
                            >
                                {nav.title.toUpperCase()}
                            </Link>
                        );
                    }
                    if (!isHome) {
                        return (
                            <Link
                                key={nav.id}
                                href={`/#${nav.toId}`}
                                onClick={handleClose}
                                className={baseClass}
                            >
                                {nav.title.toUpperCase()}
                            </Link>
                        );
                    }
                    return (
                        <ToButton
                            key={nav.id}
                            onClick={handleClose}
                            toId={nav.toId}
                            className={baseClass}
                        >
                            {nav.title.toUpperCase()}
                        </ToButton>
                    );
                })}
            </m.nav>
        </>
    );
};
