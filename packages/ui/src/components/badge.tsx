import { HTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const variantClasses: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-transparent text-sub border border-sub",
    accent: "bg-accent text-white",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
    variant?: ComponentVariant;
};

export const Badge = ({ children, variant = "secondary", className, ...rest }: BadgeProps) => (
    <span
        className={cn(
            "inline-flex items-center px-2.5 py-0.5 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%]",
            variantClasses[variant],
            className,
        )}
        {...rest}
    >
        {children}
    </span>
);
