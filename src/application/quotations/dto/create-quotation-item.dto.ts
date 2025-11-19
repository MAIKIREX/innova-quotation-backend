// quotations/dto/create-quotation-item.dto.ts
import { IsUUID, IsOptional, IsString, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateQuotationItemDto {
  @IsOptional()
  @IsUUID()
  readonly productId?: string;

  @IsString()
  readonly itemDescription: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.0001)
  readonly quantity: number;

  // Costos internos
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  readonly costUnit: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  readonly marginPercent: number;

  // Opcionalmente podrías dejar que el backend calcule marginAmount, saleUnit, totalCost/totalSale.
  // Si quieres que el frontend los mande, puedes incluirlos:
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly marginAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly saleUnit?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalCost?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalSale?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly order?: number;
}
