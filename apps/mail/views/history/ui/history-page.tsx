import { PageMotion } from "@/shared/ui";

export function HistoryPage() {
    return (
        <PageMotion>
        <div className="px-10 py-10">
            <header className="mb-10 border-b border-[var(--surface-border)] pb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-2">
                    Katyusha Mail
                </p>
                <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-black leading-none -tracking-[0.04em] text-[var(--foreground)] uppercase">
                    История
                </h1>
                <p className="mt-3 text-sm text-[var(--foreground-muted)] -tracking-[0.01em]">
                    История отправок
                </p>
            </header>

            <div
                className="flex items-center justify-center border border-[var(--surface-border)] text-[var(--foreground-muted)] text-sm -tracking-[0.01em]"
                style={{ minHeight: "200px" }}
            >
                в разработке
            </div>
        </div>
        </PageMotion>
    );
}
