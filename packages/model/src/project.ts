import type { ID } from "./common";

export type ProjectStatus = "active" | "archived";

export type Project = {
  id: ID;
  name: string;
  slug: string;
  domain?: string;
  ownerId: ID;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
};

export type CreateProjectDto = {
  name: string;
  slug: string;
  domain?: string;
};

export type UpdateProjectDto = Partial<
  Pick<Project, "name" | "slug" | "domain" | "status">
>;

export type ProjectRole = "owner" | "editor" | "viewer";

/** Назначаемые роли участника (owner — только создатель проекта). */
export type AssignableProjectRole = Exclude<ProjectRole, "owner">;

export type ProjectMember = {
  id: ID;
  projectId: ID;
  userId: ID;
  role: ProjectRole;
  createdAt: string;
};

/** Участник проекта вместе с данными пользователя — для списка участников. */
export type ProjectMemberDetail = ProjectMember & {
  email: string;
  firstName: string;
  lastName: string;
};

export type AddProjectMemberDto = {
  email: string;
  role: AssignableProjectRole;
};

export type UpdateProjectMemberDto = {
  role: AssignableProjectRole;
};

/** Текущая роль пользователя в проекте (для гейтинга UI). */
export type ProjectAccess = {
  role: ProjectRole;
};
