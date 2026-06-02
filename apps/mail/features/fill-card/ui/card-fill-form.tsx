"use client";

import { useEffect } from "react";
import { CARD_TEMPLATES } from "@/entities/business-card";
import { useFillCard } from "../model/use-fill-card";
import { cn } from "@/shared/ui";

const inputClass = cn(
    "w-full bg-[var(--surface)] border border-[var(--surface-border)] text-[var(--foreground)]",
    "px-4 py-3 text-sm outline-none transition-colors duration-150",
    "focus:border-[var(--accent)] placeholder:text-[var(--foreground-muted)]",
);

const labelClass = "block text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2";

type Props = {
    templateId: string;
};

export function CardFillForm({ templateId }: Props) {
    const { selectedTemplateId, fieldValues, setTemplate, setField } = useFillCard();

    useEffect(() => {
        if (selectedTemplateId !== templateId) {
            setTemplate(templateId);
        }
    }, [templateId, selectedTemplateId, setTemplate]);

    const template = CARD_TEMPLATES.find((t) => t.id === templateId);

    if (!template) {
        return (
            <p className="text-[var(--foreground-muted)] text-sm">
                Шаблон не найден
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-5">
            {template.fields.map((field) => (
                <div key={field.key}>
                    <label htmlFor={field.key} className={labelClass}>
                        {field.label}
                        {field.required && (
                            <span className="ml-1 text-[var(--accent)]">*</span>
                        )}
                    </label>
                    <input
                        id={field.key}
                        type="text"
                        placeholder={field.label}
                        value={fieldValues[field.key] ?? ""}
                        onChange={(e) => setField(field.key, e.target.value)}
                        className={inputClass}
                    />
                </div>
            ))}
        </div>
    );
}
