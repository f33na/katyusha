"use client";

import { useState, useEffect } from "react";

type Theme = "light" | "dark";

export function useTheme() {
    const [theme, setTheme] = useState<Theme>("light");

    useEffect(() => {
        const saved = (localStorage.getItem("mail-theme") ?? "light") as Theme;
        setTheme(saved);
    }, []);

    const toggle = () => {
        const next: Theme = theme === "light" ? "dark" : "light";
        setTheme(next);
        localStorage.setItem("mail-theme", next);
        document.documentElement.classList.toggle("dark", next === "dark");
    };

    return { theme, toggle };
}
