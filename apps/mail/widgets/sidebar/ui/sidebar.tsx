"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/shared/config";
import { cn } from "@/shared/ui";
import { useLogout } from "@/features/auth";
import { useTheme } from "@/shared/lib";

const NAV_ITEMS = [
    { href: ROUTES.compose, label: "Написать письмо" },
    { href: ROUTES.cards, label: "Визитки" },
    { href: ROUTES.history, label: "История" },
] as const;

export function Sidebar() {
    const pathname = usePathname();
    const logout = useLogout();
    const { theme, toggle } = useTheme();

    return (
        <aside className="w-52 shrink-0 border-r border-[var(--surface-border)] flex flex-col min-h-screen bg-[var(--surface)]">
            <div className="px-6 pt-8 pb-6 border-b border-[var(--surface-border)]">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)]">
                    Katyusha
                </p>
                <span className="block text-[2rem] font-black leading-none -tracking-[0.04em] text-[var(--accent)] uppercase mt-1">
                    Mail
                </span>
            </div>

            <nav className="flex flex-col flex-1 px-4 py-5 gap-0.5">
                {NAV_ITEMS.map(({ href, label }) => {
                    const isActive = pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "group relative flex items-center px-2 py-2.5 text-[13px] -tracking-[0.02em] transition-colors duration-150",
                                isActive
                                    ? "text-[var(--foreground)] font-medium"
                                    : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]",
                            )}
                        >
                            {isActive && (
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-[var(--accent)]" />
                            )}
                            <span className={cn(
                                "border-b border-transparent transition-colors duration-150",
                                !isActive && "group-hover:border-[var(--foreground)]",
                            )}>
                                {label}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            <div className="px-4 pb-3 border-t border-[var(--surface-border)] pt-4 flex flex-col gap-0.5">
                <button
                    type="button"
                    onClick={toggle}
                    className="group flex items-center px-2 py-2 w-full text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-150"
                >
                    <span className="border-b border-transparent group-hover:border-[var(--foreground)] transition-colors duration-150">
                        {theme === "light" ? "тёмная" : "светлая"}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={logout}
                    className="group flex items-center px-2 py-2 w-full text-[13px] -tracking-[0.02em] text-[var(--foreground-muted)] hover:text-[var(--danger)] transition-colors duration-150"
                >
                    <span className="border-b border-transparent group-hover:border-[var(--danger)] transition-colors duration-150">
                        Выйти
                    </span>
                </button>
            </div>
        </aside>
    );
}
