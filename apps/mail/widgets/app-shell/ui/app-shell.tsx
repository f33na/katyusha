import { Sidebar } from "@/widgets/sidebar";
import { WithChildren } from "@/shared/lib";

export function AppShell({ children }: WithChildren) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    );
}
