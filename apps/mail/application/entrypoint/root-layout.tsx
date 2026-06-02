import { WithChildren } from "@/shared/lib";
import { QueryProvider } from "@/application/providers";
import { helveticaNeueFont } from "@/application/styles";
import { Toaster } from "@katyusha/ui";

const themeScript = `try{document.documentElement.classList.toggle('dark',localStorage.getItem('mail-theme')==='dark')}catch(e){}`;

export const RootLayout = ({ children }: WithChildren) => {
    return (
        <html lang="ru" className="no-scrollbar" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className={`${helveticaNeueFont.variable} font-[family-name:var(--font-helvetica-neue)] antialiased`}>
                <QueryProvider>
                    {children}
                    <Toaster />
                </QueryProvider>
            </body>
        </html>
    );
};
