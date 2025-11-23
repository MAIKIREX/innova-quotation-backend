// customers/dto/create-customer.dto.ts
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCustomerDto {
  @ApiProperty({ example: 'Juan Perez', maxLength: 200 })
  @IsString()
  @MaxLength(200)
  readonly name: string;

  @ApiPropertyOptional({ example: '12345678', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  readonly nitCi?: string;

  @ApiPropertyOptional({ example: 'cliente@mail.com', maxLength: 150 })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  readonly email?: string;

  @ApiPropertyOptional({ example: '+59170000000', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly phone?: string;

  @ApiPropertyOptional({ example: 'Av. Central 456' })
  @IsOptional()
  @IsString()
  readonly address?: string;

  @ApiPropertyOptional({ example: 'Notas internas sobre el cliente' })
  @IsOptional()
  @IsString()
  readonly notes?: string;
}
