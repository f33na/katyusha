"use client";

import { HTMLAttributes, ReactNode, useState } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const wrapperVariant: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white",
    secondary: "bg-primary text-sub",
    accent: "bg-accent text-white",
};

const borderVariant: Record<ComponentVariant, string> = {
    classic: "border-primary/15",
    secondary: "border-sub/15",
    accent: "border-primary/15",
};

export type AccordionItem = {
    title: string;
    content: ReactNode;
};

type AccordionProps = HTMLAttributes<HTMLDivElement> & {
    items: AccordionItem[];
    variant?: ComponentVariant;
};

export const Accordion = ({ items, variant = "secondary", className, ...rest }: AccordionProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div
            className={cn("flex flex-col", wrapperVariant[variant], className)}
            {...rest}
        >
            {items.map(({ title, content }, i) => {
                const isOpen = openIndex === i;
                return (
                    <div key={i} className={cn("border-t", borderVariant[variant], i === 0 && "border-t-0")}>
                        <button
                            className="w-full flex items-center justify-between px-4 py-4 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] cursor-pointer"
                            onClick={() => setOpenIndex(isOpen ? null : i)}
                            aria-expanded={isOpen}
                        >
                            <span>{title}</span>
                            <span
                                className="ml-4 shrink-0 transition-transform duration-250 text-lg leading-none"
                                style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                            >
                                +
                            </span>
                        </button>
                        {/* grid-rows animation: 0fr → 1fr */}
                        <div
                            className={cn(
                                "grid transition-[grid-template-rows] duration-250 ease-out",
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                            )}
                        >
                            <div className="overflow-hidden">
                                <div className="px-4 pb-4 text-mb-common sm:text-common opacity-70">
                                    {content}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// Single-item collapsible (заголовок + один контент)
type CollapsibleProps = HTMLAttributes<HTMLDivElement> & {
    title: string;
    variant?: ComponentVariant;
    defaultOpen?: boolean;
};

export const Collapsible = ({
    title,
    children,
    variant = "secondary",
    defaultOpen = false,
    className,
    ...rest
}: CollapsibleProps) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={cn(wrapperVariant[variant], className)} {...rest}>
            <button
                className="w-full flex items-center justify-between px-4 py-4 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] cursor-pointer"
                onClick={() => setIsOpen((v) => !v)}
                aria-expanded={isOpen}
            >
                <span>{title}</span>
                <span
                    className="ml-4 shrink-0 transition-transform duration-250 text-lg leading-none"
                    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                    +
                </span>
            </button>
            <div
                className={cn(
                    "grid transition-[grid-template-rows] duration-250 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
            >
                <div className="overflow-hidden">
                    <div className="px-4 pb-4 text-mb-common sm:text-common opacity-70">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};
