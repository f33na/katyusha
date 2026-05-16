import type { ID } from "./common";

export type UserRole = "admin" | "manager" | "viewer";

export type User = {
  id: ID;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
};

export type CreateUserDto = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
};

export type UpdateUserDto = Partial<Pick<CreateUserDto, "firstName" | "lastName" | "role">>;
