import { WithBase } from "@/shared/lib/props";
import { cn } from "@/shared/ui";

export const Page = ({ children, className, style }: WithBase) => {
    return (
        <main
            className={cn(
                "min-h-screen w-full flex flex-col overflow-hidden",
                className
            )}
            style={style}
        >
            {children}
        </main>
    );
};

