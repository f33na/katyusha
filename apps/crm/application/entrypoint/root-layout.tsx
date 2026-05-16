import { cn } from "@/shared/ui";

export const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ru">
      <body className={cn("antialiased")}>{children}</body>
    </html>
  );
};
