import { CSSProperties, ReactNode } from "react";
import { cn } from "@/shared/ui";

// Бордовая палитра — единственный акцент на тёмной интимной подложке.
const theme: CSSProperties = {
    "--mar-ink": "#0c0a0b",
    "--mar-cream": "#f1ede6",
    "--mar-wine": "#b1314a",
} as CSSProperties;

type MarShellProps = {
    children: ReactNode;
    className?: string;
};

export const MarShell = ({ children, className }: MarShellProps) => (
    <main
        style={theme}
        className={cn(
            "min-h-screen w-full flex flex-col items-center justify-center bg-[var(--mar-ink)] px-6 py-16",
            className
        )}
    >
        {children}
    </main>
);
