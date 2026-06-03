import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import type { CreateUserDto, UserRole } from '@katyusha/model';

export class RegisterDto implements CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @MinLength(1)
  firstName: string;

  @IsString()
  @MinLength(1)
  lastName: string;

  @IsOptional()
  @IsString()
  role?: UserRole;
}
