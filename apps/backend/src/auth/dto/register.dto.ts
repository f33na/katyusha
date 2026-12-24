import { IsEmail, IsString, MinLength } from 'class-validator';
import type { CreateUserDto } from '@katyusha/model';

// No role here: a public sign-up must not choose its own role.
// forbidNonWhitelisted rejects a request that sends one.
export class RegisterDto implements Omit<CreateUserDto, 'role'> {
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
}
