"use client";

import { FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button, Input, cn } from "@/shared/ui";

type CredentialStageProps = {
    /** Порядковый ярлык этапа: «01», «02». */
    step: string;
    /** Короткое имя поля под номером. */
    label: string;
    /** Загадка-подсказка — понятна только знающему человеку. */
    riddle: string;
    placeholder: string;
    type?: "text" | "password";
    submitLabel: string;
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
    error?: string | null;
    busy?: boolean;
    onBack?: () => void;
};

export const CredentialStage = ({
    step,
    label,
    riddle,
    placeholder,
    type = "text",
    submitLabel,
    value,
    onChange,
    onSubmit,
    error,
    busy,
    onBack,
}: CredentialStageProps) => {
    const reduce = useReducedMotion();

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (!value.trim() || busy) return;
        onSubmit();
    };

    return (
        <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: "easeOut" }}
            className="w-full max-w-md flex flex-col gap-8"
        >
            <div className="flex flex-col gap-3">
                <span className="text-[var(--mar-wine)] text-common -tracking-[5%]">
                    {step}&nbsp;—&nbsp;{label}
                </span>
                <p className="text-[var(--mar-cream)]/85 text-big -tracking-[5%] leading-snug">
                    {riddle}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                    autoFocus
                    type={type}
                    value={value}
                    error={Boolean(error)}
                    disabled={busy}
                    placeholder={placeholder}
                    onChange={event => onChange(event.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    style={{
                        color: "var(--mar-cream)",
                        caretColor: "var(--mar-wine)",
                    }}
                    className={cn(
                        "bg-transparent text-big py-4",
                        "border-[var(--mar-cream)]/20 placeholder:text-[var(--mar-cream)]/30",
                        "focus:border-[var(--mar-wine)]",
                        error && "border-[var(--mar-wine)]"
                    )}
                />

                <div className="min-h-5">
                    {error && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[var(--mar-wine)] text-common -tracking-[5%]"
                        >
                            {error}
                        </motion.span>
                    )}
                </div>

                <div className="flex items-center gap-6">
                    <Button
                        type="submit"
                        disabled={busy || !value.trim()}
                        className={cn(
                            "bg-[var(--mar-wine)] border-[var(--mar-wine)] text-[var(--mar-cream)]!",
                            "hover:opacity-85 hover:bg-[var(--mar-wine)] hover:text-[var(--mar-cream)]!",
                            "disabled:opacity-40"
                        )}
                    >
                        {busy ? "…" : submitLabel}
                    </Button>

                    {onBack && (
                        <button
                            type="button"
                            onClick={onBack}
                            disabled={busy}
                            className="text-[var(--mar-cream)]/45 text-common -tracking-[5%] hover:text-[var(--mar-cream)]/80 transition-colors disabled:opacity-40"
                        >
                            назад
                        </button>
                    )}
                </div>
            </form>
        </motion.div>
    );
};
