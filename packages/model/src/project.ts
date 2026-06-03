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

export type ProjectMember = {
  id: ID;
  projectId: ID;
  userId: ID;
  role: ProjectRole;
  createdAt: string;
};
