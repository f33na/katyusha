"use client";

import { useState } from "react";
import { CARD_TEMPLATES, CardKatyushaPromo, CardKatyushaTeam, getCardHtml } from "@/entities/business-card";
import { CardFillForm, useFillCard } from "@/features/fill-card";
import { useDownloadCard } from "@/features/download-card";
import { cn, PageMotion } from "@/shared/ui";

type Props = {
    templateId: string;
};

export function CardEditorPage({ templateId }: Props) {
    const [copied, setCopied] = useState(false);
    const { fieldValues } = useFillCard();
    const { downloadPdf, downloadPng } = useDownloadCard(
        fieldValues && Object.keys(fieldValues).length > 0
            ? { templateId, fields: fieldValues, createdAt: new Date() }
            : null,
    );

    const template = CARD_TEMPLATES.find((t) => t.id === templateId);

    if (!template) {
        return (
            <PageMotion>
                <div className="px-10 py-10">
                    <p className="text-[var(--foreground-muted)] text-sm -tracking-[0.01em]">Шаблон не найден</p>
                </div>
            </PageMotion>
        );
    }

    return (
        <PageMotion>
        <div className="px-10 py-10">
            <header className="mb-10 border-b border-[var(--surface-border)] pb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-2">
                    Визитки
                </p>
                <h1 className="text-[clamp(2rem,4vw,3rem)] font-black leading-none -tracking-[0.04em] text-[var(--foreground)] uppercase">
                    {template.name}
                </h1>
                <p className="mt-3 text-sm text-[var(--foreground-muted)] -tracking-[0.01em]">
                    Заполните поля и скачайте визитку
                </p>
            </header>

            <div className="flex flex-col gap-10 lg:flex-row">
                <section className="flex-1 max-w-md">
                    <h2 className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-6">
                        Данные
                    </h2>
                    <CardFillForm templateId={templateId} />
                </section>

                <section className="flex-1 max-w-md">
                    <h2 className="text-[9px] uppercase tracking-[0.3em] text-[var(--foreground-muted)] mb-6">
                        Предпросмотр
                    </h2>

                    <div className="overflow-auto">
                        {templateId === "katyusha-promo" ? (
                            <CardKatyushaPromo fields={fieldValues} />
                        ) : templateId === "katyusha-team" ? (
                            <CardKatyushaTeam fields={fieldValues} />
                        ) : (
                            <div
                                className={cn(
                                    "border border-[var(--surface-border)] bg-[var(--surface)]",
                                    "p-8 aspect-[1.75/1] flex flex-col justify-between",
                                )}
                            >
                                <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--accent)]">
                                    Katyusha Studio
                                </div>

                                <div className="flex flex-col gap-1">
                                    {template.fields.map((field) => (
                                        <div key={field.key} className="flex items-baseline gap-2">
                                            <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--foreground-muted)] w-16 shrink-0">
                                                {field.label}
                                            </span>
                                            <span className="text-sm -tracking-[0.01em] text-[var(--foreground)] truncate">
                                                {fieldValues[field.key] || (
                                                    <span className="text-[var(--foreground-muted)] italic">
                                                        не заполнено
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button
                            type="button"
                            onClick={() => {
                                const html = getCardHtml(templateId, fieldValues, template);
                                navigator.clipboard.writeText(html).then(() => {
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 2000);
                                });
                            }}
                            className="group text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-150 flex items-center gap-2"
                        >
                            <span className="text-[var(--accent)]">{copied ? "✓" : "⧉"}</span>
                            <span className="border-b border-transparent group-hover:border-[var(--foreground)] transition-colors duration-150">
                                {copied ? "скопировано" : "скопировать html"}
                            </span>
                        </button>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <button
                            onClick={downloadPdf}
                            className={cn(
                                "flex-1 py-3 text-[11px] uppercase tracking-[0.2em] border transition-colors duration-150",
                                "border-[var(--accent)] text-[var(--accent)]",
                                "hover:bg-[var(--accent)] hover:text-[var(--background)]",
                            )}
                        >
                            PDF
                        </button>
                        <button
                            onClick={downloadPng}
                            className={cn(
                                "flex-1 py-3 text-[11px] uppercase tracking-[0.2em] border transition-colors duration-150",
                                "border-[var(--surface-border)] text-[var(--foreground-muted)]",
                                "hover:border-[var(--foreground)] hover:text-[var(--foreground)]",
                            )}
                        >
                            PNG
                        </button>
                    </div>
                </section>
            </div>
        </div>
        </PageMotion>
    );
}
