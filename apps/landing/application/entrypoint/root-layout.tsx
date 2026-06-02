import { WithChilrden } from "@/shared/lib/props";
import { cn } from "@/shared/ui";
import ReactLenis from "lenis/react";
import { helveticaNeueFont } from "../styles";
import { OrganizationSchema } from "./schema";

export const RootLayout = ({ children }: WithChilrden) => {
    return (
        <>
            {/* no-scrollbar скрывает нативный скроллбар — скролл ведёт Lenis */}
            <html lang="ru" className="no-scrollbar">
                <head>
                    <OrganizationSchema />
                </head>
                <ReactLenis root />
                <body className={cn(helveticaNeueFont, "antialiased")}>
                    {children}
                </body>
            </html>
        </>
    );
};

