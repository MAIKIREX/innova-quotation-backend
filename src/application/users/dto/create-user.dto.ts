import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { CreateProfileDto } from './create-profile.dto';
import { Role } from '../../../core/auth/models/roles.model';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  readonly password: string;
  @ValidateNested()
  @Type(() => CreateProfileDto)
  @IsNotEmpty()
  readonly profile: CreateProfileDto;
  @IsEnum(Role)
  @IsOptional()
  readonly role?: Role;
}
