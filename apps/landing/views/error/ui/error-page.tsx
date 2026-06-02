"use client";

import { useEffect } from "react";
import { StatusScreen } from "@/widgets/status-screen";

// Пропсы Next.js для error.tsx: сам объект ошибки (с digest) и reset для повторного рендера сегмента
type ErrorPageProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

export const ErrorPage = ({ error, reset }: ErrorPageProps) => {
    useEffect(() => {
        // TODO: подключить реальный мониторинг (Sentry и т.п.)
        console.error(error);
    }, [error]);

    return (
        <StatusScreen
            code="500"
            title="Что-то сломалось на нашей стороне."
            actions={[
                { label: "Попробовать снова", onClick: reset },
                { label: "На главную", href: "/" },
            ]}
        />
    );
};
