import { HTMLAttributes, AnchorHTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const wrapperVariant: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-primary text-sub",
    accent: "bg-accent text-white",
};

const itemBase = "block px-4 py-2.5 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] transition-colors duration-150";

const itemVariant: Record<ComponentVariant, { default: string; active: string }> = {
    classic: { default: "hover:opacity-70", active: "opacity-50" },
    secondary: { default: "hover:text-hint", active: "text-hint" },
    accent: { default: "hover:opacity-70", active: "opacity-50" },
};

export type NavItem = {
    label: string;
    href: string;
    active?: boolean;
};

type NavProps = HTMLAttributes<HTMLElement> & {
    items: NavItem[];
    variant?: ComponentVariant;
    orientation?: "horizontal" | "vertical";
};

export const Nav = ({
    items,
    variant = "secondary",
    orientation = "vertical",
    className,
    ...rest
}: NavProps) => (
    <nav
        className={cn(
            "flex",
            orientation === "horizontal" ? "flex-row" : "flex-col",
            wrapperVariant[variant],
            className,
        )}
        {...rest}
    >
        {items.map(({ label, href, active }, i) => (
            <a
                key={`${i}-${label}`}
                href={href}
                className={cn(
                    itemBase,
                    active ? itemVariant[variant].active : itemVariant[variant].default,
                )}
            >
                {label}
            </a>
        ))}
    </nav>
);

type NavItemAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: ComponentVariant;
    active?: boolean;
};

export const NavItem = ({ children, variant = "secondary", active, className, ...rest }: NavItemAnchorProps) => (
    <a
        className={cn(
            itemBase,
            active ? itemVariant[variant].active : itemVariant[variant].default,
            className,
        )}
        {...rest}
    >
        {children}
    </a>
);
