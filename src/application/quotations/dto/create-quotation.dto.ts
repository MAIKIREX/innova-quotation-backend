// quotations/dto/create-quotation.dto.ts
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateQuotationItemDto } from './create-quotation-item.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum QuotationStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export class CreateQuotationDto {
  @ApiProperty({ example: 'e8c8c8d4-6d0b-4f1f-9a8b-2e97b3f9d111', description: 'ID de la empresa emisora' })
  @IsUUID()
  readonly companyId: string;

  @ApiProperty({ example: 'c2a5b7f1-1b2c-4d3e-9f8a-7b6c5d4e3f21', description: 'ID del cliente' })
  @IsUUID()
  readonly customerId: string;

  @ApiPropertyOptional({ example: 'f1a2b3c4-5d6e-7f8a-9b0c-1d2e3f4a5b6c', description: 'Usuario creador (normalmente viene del token)' })
  @IsOptional()
  @IsUUID()
  readonly userId?: string; // normalmente sale del token

  @ApiPropertyOptional({ example: 'PF-2025-001', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  readonly number?: string;

  @ApiProperty({ example: '2025-01-15', description: 'Fecha de emisión ISO' })
  @IsDateString()
  readonly issueDate: string;

  @ApiPropertyOptional({ example: '2025-01-30', description: 'Fecha de vencimiento ISO' })
  @IsOptional()
  @IsDateString()
  readonly dueDate?: string;

  @ApiProperty({ example: 'USD', maxLength: 10 })
  @IsString()
  @MaxLength(10)
  readonly currency: string;

  @ApiPropertyOptional({ example: 'Entrega en 7 días' })
  @IsOptional()
  @IsString()
  readonly notes?: string;

  @ApiPropertyOptional({ example: 'Garantía de 1 año' })
  @IsOptional()
  @IsString()
  readonly warranty?: string;

  @ApiPropertyOptional({ example: '50% anticipo, 50% contra entrega' })
  @IsOptional()
  @IsString()
  readonly paymentTerms?: string;

  @ApiPropertyOptional({ example: 'Depósito central' })
  @IsOptional()
  @IsString()
  readonly deliveryPlace?: string;

  @ApiPropertyOptional({ enum: QuotationStatus, example: QuotationStatus.DRAFT })
  @IsOptional()
  @IsEnum(QuotationStatus)
  readonly status?: QuotationStatus;

  // Si quieres enviar totales desde el frontend, los pones aquí como opcionales.
  // Si prefieres que el backend los calcule, NO hace falta incluirlos.
  @ApiPropertyOptional({ example: 1000.5 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly subtotalAmount?: number;

  @ApiPropertyOptional({ example: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly discountAmount?: number;

  @ApiPropertyOptional({ example: 130 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly taxIvaAmount?: number;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly taxItAmount?: number;

  @ApiPropertyOptional({ example: 1080.5 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalAmount?: number;

  @ApiPropertyOptional({ example: 800 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalCost?: number;

  @ApiPropertyOptional({ example: 280.5 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly grossProfit?: number;

  @ApiPropertyOptional({ example: 250.5 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly netProfit?: number;

  @ApiPropertyOptional({ example: 22.5 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly globalMarginPercent?: number;

  // 🔹 Items de la proforma
  @ApiProperty({
    type: [CreateQuotationItemDto],
    description: 'Ítems incluidos en la proforma',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuotationItemDto)
  readonly items: CreateQuotationItemDto[];
}
