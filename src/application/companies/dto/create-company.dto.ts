// companies/dto/create-company.dto.ts
import { IsEmail, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @MaxLength(200)
  readonly name: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly nit?: string;

  @IsOptional()
  @IsString()
  readonly address?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly phone?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  readonly email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  readonly city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  readonly country?: string;

  @IsOptional()
  @IsUrl()
  readonly logoUrl?: string;
}
