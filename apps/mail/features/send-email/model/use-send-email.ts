"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "@katyusha/ui";
import { apiClient } from "@/shared/api";
import { SendEmailFormData } from "./schema";

type SendEmailResponse = {
    success: boolean;
    messageId?: string;
};

export function useSendEmail() {
    return useMutation({
        mutationFn: (data: SendEmailFormData) =>
            apiClient<SendEmailResponse>("/api/email/send", {
                method: "POST",
                body: JSON.stringify(data),
            }),
        onSuccess: () => toast.success("Письмо отправлено"),
        onError: () => toast.error("Ошибка отправки", { description: "Попробуйте ещё раз" }),
    });
}
