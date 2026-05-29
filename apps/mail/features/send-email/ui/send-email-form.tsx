"use client";

import { Form, FormField } from "@katyusha/form";
import { Button } from "@/shared/ui";
import { ImportCardButton } from "@/features/import-card";
import { sendEmailSchema, SendEmailFormData } from "../model/schema";
import { useSendEmail } from "../model/use-send-email";

const defaultValues: SendEmailFormData = {
    to: "",
    subject: "",
    mode: "text",
    body: "",
};

export function SendEmailForm() {
    const { mutateAsync, isPending } = useSendEmail();

    async function onSubmit(data: SendEmailFormData) {
        await mutateAsync(data);
    }

    return (
        <Form
            schema={sendEmailSchema}
            defaultValues={defaultValues}
            onSubmit={onSubmit}
            className="flex flex-col gap-6"
        >
            {({ formState, watch, setValue, register }) => {
                const mode = watch("mode");

                return (
                    <>
                        <FormField<SendEmailFormData>
                            name="to"
                            label="Кому"
                            inputProps={{ placeholder: "recipient@example.com" }}
                        />
                        <FormField<SendEmailFormData>
                            name="subject"
                            label="Тема"
                            inputProps={{ placeholder: "Тема письма" }}
                        />

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-0">
                                <button
                                    type="button"
                                    onClick={() => setValue("mode", "text")}
                                    className={
                                        mode === "text"
                                            ? "bg-[var(--foreground)] text-[var(--background)] px-4 py-1.5 text-xs uppercase tracking-widest"
                                            : "border border-[var(--surface-border)] text-[var(--foreground-muted)] px-4 py-1.5 text-xs uppercase tracking-widest hover:border-[var(--foreground-muted)]"
                                    }
                                >
                                    Текст
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setValue("mode", "html")}
                                    className={
                                        mode === "html"
                                            ? "bg-[var(--foreground)] text-[var(--background)] px-4 py-1.5 text-xs uppercase tracking-widest"
                                            : "border border-[var(--surface-border)] text-[var(--foreground-muted)] px-4 py-1.5 text-xs uppercase tracking-widest hover:border-[var(--foreground-muted)]"
                                    }
                                >
                                    HTML
                                </button>
                            </div>
                            {mode === "html" && (
                                <ImportCardButton onImport={(html) => setValue("body", html)} />
                            )}
                            </div>

                            {mode === "text" ? (
                                <FormField<SendEmailFormData>
                                    name="body"
                                    label="Сообщение"
                                    type="textarea"
                                    inputProps={{ placeholder: "Текст письма...", rows: 10 } as { placeholder: string; rows: number }}
                                />
                            ) : (
                                <div className="flex flex-col gap-2">
                                    <textarea
                                        {...register("body")}
                                        placeholder="<p>HTML письма...</p>"
                                        rows={10}
                                        className="font-mono text-sm w-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--foreground)] p-3 resize-y outline-none focus:border-[var(--foreground-muted)]"
                                    />
                                    <div
                                        className="border border-[var(--surface-border)] p-4 max-h-48 overflow-auto bg-[var(--surface)] text-[var(--foreground)] text-sm"
                                        dangerouslySetInnerHTML={{ __html: watch("body") ?? "" }}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <Button
                                type="submit"
                                variant="accent"
                                size="lg"
                                disabled={formState.isSubmitting || isPending}
                            >
                                {formState.isSubmitting || isPending ? "Отправка..." : "Отправить"}
                            </Button>
                        </div>
                    </>
                );
            }}
        </Form>
    );
}
