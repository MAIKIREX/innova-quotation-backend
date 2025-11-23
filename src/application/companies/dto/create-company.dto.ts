// companies/dto/create-company.dto.ts
import { IsEmail, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompanyDto {
  @ApiProperty({ example: 'Innova S.R.L.', maxLength: 200 })
  @IsString()
  @MaxLength(200)
  readonly name: string;

  @ApiPropertyOptional({ example: '1234567-8', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly nit?: string;

  @ApiPropertyOptional({ example: 'Av. Siempre Viva 123' })
  @IsOptional()
  @IsString()
  readonly address?: string;

  @ApiPropertyOptional({ example: '+591 70000000', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly phone?: string;

  @ApiPropertyOptional({ example: 'contacto@innova.com', maxLength: 150 })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  readonly email?: string;

  @ApiPropertyOptional({ example: 'Santa Cruz', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  readonly city?: string;

  @ApiPropertyOptional({ example: 'Bolivia', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  readonly country?: string;

  @ApiPropertyOptional({ example: 'https://mi-sitio.com/logo.png' })
  @IsOptional()
  @IsUrl()
  readonly logoUrl?: string;
}
