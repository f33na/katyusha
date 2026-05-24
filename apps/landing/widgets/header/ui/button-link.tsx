"use client";

import { typeGuard } from "@/shared/lib/is";
import { ToButton } from "@/shared/lib/nav";
import { WithBase } from "@/shared/lib/props";
import { cn } from "@/shared/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";

type ButtonLinkProps = WithBase<
    { href: string; type: "link" } | { toId: string; type: "toId" }
>;

export const ButtonLink = (props: ButtonLinkProps) => {
    const pathname = usePathname();
    const isHome = pathname === "/";

    if (typeGuard<{ toId: string; type: "toId" }>(props.type === "toId")(props)) {
        if (!isHome) {
            return (
                <Link
                    href={`/#${props.toId}`}
                    style={props.style}
                    className={cn("shrink-0 font-bold", props.className)}
                >
                    {props.children}
                </Link>
            );
        }
        return (
            <ToButton
                toId={props.toId}
                className={cn("shrink-0 font-bold", props.className)}
            >
                {props.children}
            </ToButton>
        );
    }

    return (
        <Link
            href={props.href}
            style={props.style}
            className={cn("shrink-0 font-bold", props.className)}
        >
            {props.children}
        </Link>
    );
};
