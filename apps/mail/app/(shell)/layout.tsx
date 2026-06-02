import { AppShell } from "@/widgets/app-shell";
import { WithChildren } from "@/shared/lib";

export default function ShellLayout({ children }: WithChildren) {
    return <AppShell>{children}</AppShell>;
}
