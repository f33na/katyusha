import Link from "next/link";
import type { User, UserRole } from "@katyusha/model";
import { Badge, SmallHead, Text, type ComponentVariant } from "@/shared/ui";

const roleVariant: Record<UserRole, ComponentVariant> = {
  admin: "accent",
  manager: "classic",
  viewer: "secondary",
};

const roleLabel: Record<UserRole, string> = {
  admin: "админ",
  manager: "менеджер",
  viewer: "наблюдатель",
};

export function UserCard({ user }: { user: User }) {
  return (
    <Link
      href={`/admin/users/${user.id}`}
      className="flex flex-col gap-2 border border-sub/15 p-5 transition-colors duration-200 hover:border-sub"
    >
      <div className="flex items-start justify-between gap-3">
        <SmallHead tag="h3" textSize="small-head">
          {user.firstName} {user.lastName}
        </SmallHead>
        <Badge variant={roleVariant[user.role]}>{roleLabel[user.role]}</Badge>
      </div>
      <Text className="text-hint" textSize="common">
        {user.email}
      </Text>
    </Link>
  );
}
