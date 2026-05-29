import { HTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const wrapperVariant: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white border-white/20",
    secondary: "bg-primary text-sub border-sub",
    accent: "bg-accent text-white border-white/20",
};

const itemVariant: Record<ComponentVariant, string> = {
    classic: "hover:bg-primary/10 border-primary/10",
    secondary: "hover:bg-sub/5 border-sub/10",
    accent: "hover:bg-primary/10 border-primary/10",
};

const dangerVariant: Record<ComponentVariant, string> = {
    classic: "text-red-400",
    secondary: "text-red-600",
    accent: "text-red-300",
};

export type MenuItem = {
    label: string;
    description?: string;
    icon?: string;
    danger?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

type MenuProps = HTMLAttributes<HTMLDivElement> & {
    items: MenuItem[];
    variant?: ComponentVariant;
};

export const Menu = ({ items, variant = "secondary", className, ...rest }: MenuProps) => (
    <div
        className={cn("flex flex-col border", wrapperVariant[variant], className)}
        role="menu"
        {...rest}
    >
        {items.map(({ label, description, danger, disabled, onClick }, i) => (
            <button
                key={i}
                role="menuitem"
                disabled={disabled}
                onClick={onClick}
                className={cn(
                    "flex flex-col gap-0.5 text-left px-4 py-3 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] transition-colors duration-150 cursor-pointer border-b last:border-b-0 disabled:opacity-30 disabled:cursor-not-allowed",
                    itemVariant[variant],
                    danger && dangerVariant[variant],
                )}
            >
                <span>{label}</span>
                {description && (
                    <span className="opacity-50 text-[11px] sm:text-[13px]">{description}</span>
                )}
            </button>
        ))}
    </div>
);

type MenuItemButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ComponentVariant;
    description?: string;
    danger?: boolean;
};

export const MenuItemButton = ({
    children,
    variant = "secondary",
    description,
    danger,
    className,
    ...rest
}: MenuItemButtonProps) => (
    <button
        className={cn(
            "flex flex-col gap-0.5 text-left px-4 py-3 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] transition-colors duration-150 cursor-pointer",
            itemVariant[variant],
            danger && dangerVariant[variant],
            className,
        )}
        {...rest}
    >
        <span>{children}</span>
        {description && (
            <span className="opacity-50 text-[11px] sm:text-[13px]">{description}</span>
        )}
    </button>
);
