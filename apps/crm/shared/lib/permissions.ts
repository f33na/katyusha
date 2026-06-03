import type { ProjectRole } from "@katyusha/model";

/** Может ли роль редактировать контент проекта (коллекции, записи). */
export const canEdit = (role: ProjectRole): boolean =>
  role === "owner" || role === "editor";

/** Может ли роль управлять участниками и настройками проекта. */
export const canManageMembers = (role: ProjectRole): boolean =>
  role === "owner";
