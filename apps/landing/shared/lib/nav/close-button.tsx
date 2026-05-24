"use client";

import { WithBase } from "@/shared/lib/props";
import dynamic from "next/dynamic";
import { ReactNode } from "react";

const CloseButtonClient = ({
    className,
    alt,
    style,
    children,
}: WithBase<{ alt?: ReactNode }>) => {
    // window.opener — страница открыта через window.open(); кнопка видна только в этом случае
    return typeof window !== "undefined" && window.opener ? (
        <button
            className={className}
            style={style}
            onClick={() => window.close()}
        >
            {children}
        </button>
    ) : typeof alt === "undefined" ? null : (
        alt
    );
};

export const CloseButton = dynamic(() => Promise.resolve(CloseButtonClient), {
    ssr: false,
    loading: () => null,
});

