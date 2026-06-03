import { LogoutButton } from "@/features/auth";
import { getCurrentUser } from "@/entities/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-black/10 px-6 py-3">
        <span className="font-semibold">Katyusha CRM</span>
        <div className="flex items-center gap-4 text-sm">
          {user && (
            <span className="text-black/60">
              {user.firstName} {user.lastName}
            </span>
          )}
          <LogoutButton />
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
