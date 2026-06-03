import { listUsers, UserCard } from "@/entities/user";
import { getAdminStats, StatsGrid } from "@/entities/admin";
import { CreateUserForm } from "@/features/users";
import { MediumHead, SmallHead, Text } from "@/shared/ui";

export default async function AdminPage() {
  const [stats, users] = await Promise.all([getAdminStats(), listUsers()]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <MediumHead tag="h1" textSize="medium-head">
          Администрирование
        </MediumHead>
        <StatsGrid stats={stats} />
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <SmallHead tag="h2" textSize="small-head">
            Пользователи
          </SmallHead>
          {users.length === 0 ? (
            <Text className="text-hint">Пока нет пользователей.</Text>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </section>

        <aside>
          <CreateUserForm />
        </aside>
      </div>
    </div>
  );
}
