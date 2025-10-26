import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Invalid Email' })
  email: string;
  @IsString()
  @MinLength(8, { message: 'Password must be at least 6 characters' })
  password: string;
}
