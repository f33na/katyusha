import { LoginForm } from "@/features/auth";

export function LoginPage() {
    return (
        <main className="min-h-screen bg-[#0f0f0f] text-[#f0ede8] flex flex-col">
            <header className="px-8 sm:px-14 pt-10">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#c8a96e]">
                    Katyusha
                </span>
            </header>

            <div className="flex-1 flex flex-col justify-center px-8 sm:px-14 py-16 max-w-lg">
                <h1 className="text-[clamp(4rem,12vw,8rem)] font-black leading-none -tracking-[0.04em] text-[#c8a96e] uppercase mb-3">
                    Mail
                </h1>
                <p className="text-[13px] text-[#f0ede8]/40 mb-14 -tracking-[0.01em]">
                    утилита студии — только для команды
                </p>

                <div style={{ "--sub-color": "#f0ede8", "--primary-color": "#1a1a1a", "--accent-color": "#c8a96e" } as React.CSSProperties}>
                    <LoginForm />
                </div>
            </div>

            <footer className="px-8 sm:px-14 pb-10">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#f0ede8]/20">
                    EST. 2023 — ∞
                </span>
            </footer>
        </main>
    );
}
