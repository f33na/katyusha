import { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const variantClasses: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-primary text-sub",
    accent: "bg-accent text-white",
};

type ArticleProps = HTMLAttributes<HTMLElement> & {
    variant?: ComponentVariant;
    title?: string;
    meta?: string;
    excerpt?: ReactNode;
};

export const Article = ({
    children,
    variant = "secondary",
    title,
    meta,
    excerpt,
    className,
    ...rest
}: ArticleProps) => (
    <article
        className={cn(
            "flex flex-col gap-4 p-5 sm:p-7 font-normal leading-tight -tracking-[5%]",
            variantClasses[variant],
            className,
        )}
        {...rest}
    >
        {meta && (
            <p className="text-mb-common sm:text-common opacity-50">{meta}</p>
        )}
        {title && (
            <h2 className="text-mb-medium-head sm:text-medium-head">{title}</h2>
        )}
        {excerpt && (
            <p className="text-mb-common sm:text-common opacity-70">{excerpt}</p>
        )}
        {children && (
            <div className="text-mb-common sm:text-common flex flex-col gap-3 opacity-80">
                {children}
            </div>
        )}
    </article>
);
