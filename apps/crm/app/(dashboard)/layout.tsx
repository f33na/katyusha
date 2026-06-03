import { LogoutButton } from "@/features/auth";
import { getCurrentUser } from "@/entities/session";
import { SmallHead, Text } from "@/shared/ui";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-sub/10 px-6 py-4">
        <SmallHead tag="p" textSize="small-head">
          KATYUSHA CRM
        </SmallHead>
        <div className="flex items-center gap-5">
          {user && (
            <Text className="text-hint" textSize="common">
              {user.firstName} {user.lastName}
            </Text>
          )}
          <LogoutButton />
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
