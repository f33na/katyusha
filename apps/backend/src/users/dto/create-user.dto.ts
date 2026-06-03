import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import type { CreateUserDto as ICreateUserDto, UserRole } from '@katyusha/model';

const ROLES: UserRole[] = ['admin', 'manager', 'viewer'];

export class CreateUserDto implements ICreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6, { message: 'Пароль — минимум 6 символов' })
  password: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsOptional()
  @IsIn(ROLES)
  role?: UserRole;
}
