import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { CreateProfileDto } from './create-profile.dto';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  readonly password: string;
  @IsNotEmpty()
  readonly profile: CreateProfileDto;
  @IsString()
  @IsOptional()
  readonly role?: string;
}
