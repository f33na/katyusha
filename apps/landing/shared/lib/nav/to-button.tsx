"use client";

import { MouseEvent } from "react";
import { isClient } from "@katyusha/ui";
import { WithBase } from "@katyusha/lib";

type ToButtonProps = WithBase<{
    toId: string;
    onClick?: (e: MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}>;

export const ToButton = ({
    toId,
    children,
    className,
    style,
    onClick,
}: ToButtonProps) => {
    const scrollToElement = () => {
        if (isClient()) {
            const element = document.getElementById(toId);
            if (element) {
                // 80px — высота фиксированного хедера
                const y = element.offsetTop - 80;
                window.scrollTo({ top: y, behavior: "smooth" });
            }
        }
    };

    return (
        <button
            className={className}
            style={style}
            onClick={e => {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onClick?.(e as any);
                scrollToElement();
            }}
        >
            {children}
        </button>
    );
};

