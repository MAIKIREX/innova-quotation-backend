// products/dto/create-product.dto.ts
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Servicio de consultoría', maxLength: 200 })
  @IsString()
  @MaxLength(200)
  readonly name: string;

  @ApiPropertyOptional({ example: 'Consultoría funcional en ERP' })
  @IsOptional()
  @IsString()
  readonly description?: string;

  @ApiPropertyOptional({ example: 'unidad', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly unit?: string;

  // Puedes mandar número y luego convertir a string en el servicio si quieres
  @ApiPropertyOptional({ example: 10.5, description: 'Costo de referencia', maximum: 999999 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly costReference?: number;

  @ApiPropertyOptional({ example: 15.75, description: 'Precio de referencia', maximum: 999999 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly priceReference?: number;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  readonly active?: boolean;
}
