import { IsEmail, IsString, MinLength } from 'class-validator';
import type { LoginDto as LoginModel } from '@katyusha/model';

export class LoginDto implements LoginModel {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
