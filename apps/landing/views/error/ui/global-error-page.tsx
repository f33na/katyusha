"use client";

import { useEffect } from "react";
import { cn } from "@/shared/ui";
import { helveticaNeueFont } from "@/application/styles";
import { StatusScreen } from "@/widgets/status-screen";

// global-error заменяет КОРНЕВОЙ layout целиком, поэтому рендерит свои <html>/<body>.
// Срабатывает только при падении самого RootLayout — крайний фолбэк.
type GlobalErrorPageProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

export const GlobalErrorPage = ({ error, reset }: GlobalErrorPageProps) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html lang="ru" className="no-scrollbar">
            <body className={cn(helveticaNeueFont, "antialiased")}>
                <StatusScreen
                    code="500"
                    title="Сайт временно недоступен."
                    actions={[{ label: "Перезагрузить", onClick: reset }]}
                />
            </body>
        </html>
    );
};
