"use client";

import { useRouter } from "next/navigation";
import { useSessionStore } from "@/entities/session";

export function useLogout() {
    const router = useRouter();
    const clearToken = useSessionStore((s) => s.clearToken);

    return () => {
        clearToken();
        router.push("/login");
    };
}
