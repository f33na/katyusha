"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";
import { WithChilrden } from "@/shared/lib/props";

export const PageTransition = ({ children }: WithChilrden) => {
    const router = useRouter();

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const link = (e.target as Element).closest("a[href]");
            if (!link) return;

            const href = link.getAttribute("href");
            if (!href) return;
            if (/^(https?:|\/\/|mailto:|tel:)/.test(href)) return;
            if (link.getAttribute("target") === "_blank") return;

            if (!("startViewTransition" in document)) return;

            e.preventDefault();

            (document as Document & { startViewTransition: (cb: () => void) => void })
                .startViewTransition(() => {
                    startTransition(() => {
                        router.push(href);
                    });
                });
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, [router]);

    return <>{children}</>;
};
