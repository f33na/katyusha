import { WithChilrden } from "@/shared/lib/props";
import { cn } from "@/shared/ui";
import ReactLenis from "lenis/react";
import { helveticaNeueFont } from "../styles";

export const RootLayout = ({ children }: WithChilrden) => {
    return (
        <>
            <html lang="ru" className="no-scrollbar">
                <ReactLenis root />
                <body className={cn(helveticaNeueFont, "antialiased")}>
                    {children}
                </body>
            </html>
        </>
    );
};

