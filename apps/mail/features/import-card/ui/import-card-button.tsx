"use client";

import { useState, useRef, useEffect } from "react";
import { CARD_TEMPLATES, getCardHtml } from "@/entities/business-card";

type Props = {
    onImport: (html: string) => void;
};

export function ImportCardButton({ onImport }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [open]);

    function handleSelect(templateId: string) {
        const template = CARD_TEMPLATES.find((t) => t.id === templateId);
        if (!template) return;

        const defaultFields = Object.fromEntries(template.fields.map((f) => [f.key, f.value]));
        const html = getCardHtml(templateId, defaultFields, template);

        onImport(html);
        setOpen(false);
    }

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-150 flex items-center gap-1.5"
            >
                <span className="text-[var(--accent)]">↗</span>
                импортировать из шаблонов
            </button>

            {open && (
                <div className="absolute left-0 top-full mt-2 z-10 min-w-56 bg-[var(--surface)] border border-[var(--surface-border)] shadow-md">
                    <p className="px-4 py-2.5 text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] border-b border-[var(--surface-border)]">
                        Выберите шаблон
                    </p>
                    {CARD_TEMPLATES.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => handleSelect(t.id)}
                            className="w-full text-left px-4 py-3 flex items-center justify-between gap-4 hover:bg-[var(--surface-border)] transition-colors duration-100"
                        >
                            <span className="text-sm text-[var(--foreground)]">{t.name}</span>
                            <span className="text-[10px] text-[var(--foreground-muted)] shrink-0">
                                {t.fields.length} {t.fields.length === 1 ? "поле" : "поля"}
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
