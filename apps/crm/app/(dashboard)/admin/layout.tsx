import { redirect } from "next/navigation";
import { getCurrentUser } from "@/entities/session";

/** Зона только для админов: всех остальных уводим на дашборд. */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") redirect("/");

  return <>{children}</>;
}
