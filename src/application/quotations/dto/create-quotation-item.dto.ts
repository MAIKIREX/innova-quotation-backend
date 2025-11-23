// quotations/dto/create-quotation-item.dto.ts
import { IsUUID, IsOptional, IsString, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQuotationItemDto {
  @ApiPropertyOptional({ example: 'b5c4d3e2-f1a0-9b8c-7d6e-5f4a3b2c1d0e', description: 'ID de producto si aplica' })
  @IsOptional()
  @IsUUID()
  readonly productId?: string;

  @ApiProperty({ example: 'Servicio de implementación ERP' })
  @IsString()
  readonly itemDescription: string;

  @ApiProperty({ example: 2, description: 'Cantidad solicitada' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.0001)
  readonly quantity: number;

  // Costos internos
  @ApiProperty({ example: 100.5, description: 'Costo unitario' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  readonly costUnit: number;

  @ApiProperty({ example: 20, description: 'Margen en porcentaje' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  readonly marginPercent: number;

  // Opcionalmente podrías dejar que el backend calcule marginAmount, saleUnit, totalCost/totalSale.
  // Si quieres que el frontend los mande, puedes incluirlos:
  @ApiPropertyOptional({ example: 20.1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly marginAmount?: number;

  @ApiPropertyOptional({ example: 120.6 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly saleUnit?: number;

  @ApiPropertyOptional({ example: 241.2 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalCost?: number;

  @ApiPropertyOptional({ example: 283.2 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalSale?: number;

  @ApiPropertyOptional({ example: 1, description: 'Orden de presentación en la proforma' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly order?: number;
}
