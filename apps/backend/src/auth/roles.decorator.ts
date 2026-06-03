import { SetMetadata } from '@nestjs/common';
import type { UserRole } from '@katyusha/model';

export const ROLES_KEY = 'roles';

/** Ограничивает доступ к обработчику указанными ролями (вместе с RolesGuard). */
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
