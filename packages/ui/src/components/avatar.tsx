import { HTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant, ComponentSize } from "./button";

const variantClasses: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-primary text-sub border border-sub",
    accent: "bg-accent text-white",
};

const sizeClasses: Record<ComponentSize, string> = {
    sm: "w-8 h-8 text-[11px]",
    md: "w-12 h-12 text-[14px]",
    lg: "w-20 h-20 text-[20px]",
};

type AvatarProps = HTMLAttributes<HTMLDivElement> & {
    initials?: string;
    src?: string;
    alt?: string;
    variant?: ComponentVariant;
    size?: ComponentSize;
};

export const Avatar = ({
    initials,
    src,
    alt,
    variant = "secondary",
    size = "md",
    className,
    ...rest
}: AvatarProps) => (
    <div
        className={cn(
            "rounded-full flex items-center justify-center overflow-hidden font-normal leading-tight -tracking-[5%] shrink-0",
            variantClasses[variant],
            sizeClasses[size],
            className,
        )}
        {...rest}
    >
        {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt ?? initials} className="w-full h-full object-cover" />
        ) : (
            <span>{initials}</span>
        )}
    </div>
);
