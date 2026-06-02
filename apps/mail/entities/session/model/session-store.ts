"use client";

import { create } from "zustand";

type SessionState = {
    token: string | null;
    setToken: (token: string) => void;
    clearToken: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
    token: null,

    setToken: (token: string) => {
        if (typeof window !== "undefined") {
            localStorage.setItem("auth-token", token);
            document.cookie = `auth-token=${token};path=/;SameSite=Strict`;
        }
        set({ token });
    },

    clearToken: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("auth-token");
            document.cookie = "auth-token=;path=/;SameSite=Strict;expires=Thu, 01 Jan 1970 00:00:00 GMT";
        }
        set({ token: null });
    },
}));
