import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { UserRole } from '@katyusha/model';
import { ROLES_KEY } from './roles.decorator';
import type { AuthUser } from './jwt.strategy';

/** Проверяет роль request.user против @Roles(...). Ставить ПОСЛЕ JwtAuthGuard. */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<UserRole[] | undefined>(
      ROLES_KEY,
      [ctx.getHandler(), ctx.getClass()],
    );
    if (!roles || roles.length === 0) return true;

    const { user } = ctx.switchToHttp().getRequest<{ user?: AuthUser }>();
    if (!user || !roles.includes(user.role as UserRole)) {
      throw new ForbiddenException('Недостаточно прав');
    }
    return true;
  }
}
