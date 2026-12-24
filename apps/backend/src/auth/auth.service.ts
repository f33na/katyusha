import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { AuthResponse, JwtPayload } from '@katyusha/model';
import { UsersService } from '../users/users.service';
import { UserEntity } from '../users/user.entity';
import { verifyPassword } from '../common/password';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    // Sign-up is open only while there are no users: the first one becomes admin.
    // After that, an admin adds users through POST /users.
    const user = await this.users.createFirstAdmin(dto);
    if (!user) {
      throw new ForbiddenException(
        'Регистрация закрыта: новых пользователей добавляет администратор',
      );
    }
    return this.buildResponse(user);
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.users.findByEmail(dto.email);
    if (!user || !(await verifyPassword(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Неверный email или пароль');
    }
    return this.buildResponse(user);
  }

  private buildResponse(user: UserEntity): AuthResponse {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    return {
      user: user.toModel(),
      tokens: { accessToken: this.jwt.sign(payload) },
    };
  }
}
