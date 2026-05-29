import { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const variantClasses: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-primary text-sub border border-sub",
    accent: "bg-accent text-white",
};

const footerBorderVariant: Record<ComponentVariant, string> = {
    classic: "border-primary/20",
    secondary: "border-sub/20",
    accent: "border-primary/20",
};

type CardProps = HTMLAttributes<HTMLDivElement> & {
    variant?: ComponentVariant;
    title?: string;
    description?: string;
    footer?: ReactNode;
};

export const Card = ({
    children,
    variant = "secondary",
    title,
    description,
    footer,
    className,
    ...rest
}: CardProps) => (
    <div
        className={cn(
            "flex flex-col gap-4 p-5 sm:p-7 font-normal leading-tight -tracking-[5%]",
            variantClasses[variant],
            className,
        )}
        {...rest}
    >
        {(title || description) && (
            <div className="flex flex-col gap-2">
                {title && (
                    <p className="text-mb-small-head sm:text-small-head font-normal">{title}</p>
                )}
                {description && (
                    <p className="text-mb-common sm:text-common opacity-70">{description}</p>
                )}
            </div>
        )}
        {children}
        {footer && (
            <div className={cn("mt-auto pt-4 border-t -mx-5 sm:-mx-7 px-5 sm:px-7", footerBorderVariant[variant])}>
                <div className="opacity-70">{footer}</div>
            </div>
        )}
    </div>
);
