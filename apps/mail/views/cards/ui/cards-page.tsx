import Link from "next/link";
import { CARD_TEMPLATES } from "@/entities/business-card";
import { ROUTES } from "@/shared/config";
import { cn, PageMotion } from "@/shared/ui";

export function CardsPage() {
    return (
        <PageMotion>
        <div className="px-10 py-10">
            <header className="mb-10 border-b border-[var(--surface-border)] pb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-2">
                    Katyusha Mail
                </p>
                <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-black leading-none -tracking-[0.04em] text-[var(--foreground)] uppercase">
                    Визитки
                </h1>
                <p className="mt-3 text-sm text-[var(--foreground-muted)] -tracking-[0.01em]">
                    Выберите шаблон, заполните поля и скачайте
                </p>
            </header>

            <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3 border border-[var(--surface-border)]">
                {CARD_TEMPLATES.map((template) => (
                    <Link
                        key={template.id}
                        href={`${ROUTES.cards}/${template.id}`}
                        className={cn(
                            "group flex flex-col gap-4 p-6 bg-[var(--background)]",
                            "border-[var(--surface-border)] transition-colors duration-200",
                            "hover:bg-[var(--surface)]",
                        )}
                    >
                        <h2 className="text-base font-medium -tracking-[0.03em] text-[var(--foreground)] group-hover:underline">
                            {template.name}
                        </h2>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)] group-hover:text-[var(--accent)] transition-colors duration-200">
                            {template.fields.length} {template.fields.length === 1 ? "поле" : "поля"}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
        </PageMotion>
    );
}
