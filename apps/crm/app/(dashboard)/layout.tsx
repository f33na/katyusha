import Link from "next/link";
import { LogoutButton } from "@/features/auth";
import { getCurrentUser } from "@/entities/session";
import { Badge, SmallHead, Text } from "@/shared/ui";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between gap-4 border-b border-sub/10 px-6 py-4">
        <div className="flex items-center gap-7">
          <SmallHead tag="p" textSize="small-head">
            KATYUSHA CRM
          </SmallHead>
          <nav className="flex items-center gap-5">
            <Link
              href="/"
              className="text-sub underline-hovered-text text-common"
            >
              Проекты
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                className="text-sub underline-hovered-text flex items-center gap-2 text-common"
              >
                Админ
                <Badge variant="accent">admin</Badge>
              </Link>
            )}
          </nav>
        </div>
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
