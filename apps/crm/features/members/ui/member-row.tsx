"use client";

import { useTransition } from "react";
import type {
  AssignableProjectRole,
  ProjectMemberDetail,
  ProjectRole,
} from "@katyusha/model";
import { Badge, Button, Select, Text, type ComponentVariant } from "@/shared/ui";
import {
  removeMemberAction,
  updateMemberRole,
} from "../model/member-actions";
import { MEMBER_ROLES, memberRoleLabels } from "../model/schema";

const roleLabel: Record<ProjectRole, string> = {
  owner: "Владелец",
  editor: "Редактор",
  viewer: "Наблюдатель",
};

const roleVariant: Record<ProjectRole, ComponentVariant> = {
  owner: "accent",
  editor: "classic",
  viewer: "secondary",
};

const roleOptions = MEMBER_ROLES.map((r) => ({
  value: r,
  label: memberRoleLabels[r],
}));

export function MemberRow({
  projectId,
  member,
  canManage,
}: {
  projectId: string;
  member: ProjectMemberDetail;
  canManage: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const isOwner = member.role === "owner";
  const editable = canManage && !isOwner;

  return (
    <div className="flex items-center justify-between gap-3 border border-sub/15 p-4">
      <div className="flex flex-col">
        <Text tag="p" textSize="common">
          {member.firstName} {member.lastName}
        </Text>
        <Text className="text-hint" textSize="common">
          {member.email}
        </Text>
      </div>

      {editable ? (
        <div className="flex items-center gap-2">
          <Select
            options={roleOptions}
            value={member.role}
            disabled={pending}
            onChange={(v) =>
              startTransition(() =>
                updateMemberRole(
                  projectId,
                  member.userId,
                  v as AssignableProjectRole,
                ),
              )
            }
            className="w-40"
          />
          <form action={removeMemberAction}>
            <input type="hidden" name="projectId" value={projectId} />
            <input type="hidden" name="userId" value={member.userId} />
            <Button type="submit" variant="secondary" size="sm" aria-label="Удалить">
              ✕
            </Button>
          </form>
        </div>
      ) : (
        <Badge variant={roleVariant[member.role]}>{roleLabel[member.role]}</Badge>
      )}
    </div>
  );
}
