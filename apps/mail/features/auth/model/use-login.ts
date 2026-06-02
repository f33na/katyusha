"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { apiClient } from "@/shared/api";
import { useSessionStore } from "@/entities/session";
import type { LoginCredentials, LoginResponse } from "@/entities/session";

async function loginRequest(credentials: LoginCredentials): Promise<LoginResponse> {
    return apiClient<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
    });
}

export function useLogin() {
    const router = useRouter();
    const setToken = useSessionStore((s) => s.setToken);

    return useMutation({
        mutationFn: loginRequest,
        onSuccess: (data) => {
            setToken(data.token);
            router.push("/compose");
        },
    });
}
