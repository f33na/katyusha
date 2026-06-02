import { SendEmailForm } from "@/features/send-email";
import { PageMotion } from "@/shared/ui";

export function ComposePage() {
    return (
        <PageMotion>
        <div className="px-10 py-10 max-w-2xl">
            <header className="mb-10 border-b border-[var(--surface-border)] pb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-2">
                    Katyusha Mail
                </p>
                <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-black leading-none -tracking-[0.04em] text-[var(--foreground)] uppercase">
                    Написать
                </h1>
                <p className="mt-3 text-sm text-[var(--foreground-muted)] -tracking-[0.01em]">
                    Отправка от имени студии
                </p>
            </header>

            <SendEmailForm />
        </div>
        </PageMotion>
    );
}
