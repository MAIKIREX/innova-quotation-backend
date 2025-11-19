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

export enum QuotationStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export class CreateQuotationDto {
  @IsUUID()
  readonly companyId: string;

  @IsUUID()
  readonly customerId: string;

  @IsOptional()
  @IsUUID()
  readonly userId?: string; // normalmente sale del token

  @IsString()
  @MaxLength(50)
  readonly number: string;

  @IsDateString()
  readonly issueDate: string;

  @IsOptional()
  @IsDateString()
  readonly dueDate?: string;

  @IsString()
  @MaxLength(10)
  readonly currency: string;

  @IsOptional()
  @IsString()
  readonly notes?: string;

  @IsOptional()
  @IsString()
  readonly warranty?: string;

  @IsOptional()
  @IsString()
  readonly paymentTerms?: string;

  @IsOptional()
  @IsString()
  readonly deliveryPlace?: string;

  @IsOptional()
  @IsEnum(QuotationStatus)
  readonly status?: QuotationStatus;

  // Si quieres enviar totales desde el frontend, los pones aquí como opcionales.
  // Si prefieres que el backend los calcule, NO hace falta incluirlos.
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly subtotalAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly discountAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly taxIvaAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly taxItAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly totalCost?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly grossProfit?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly netProfit?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  readonly globalMarginPercent?: number;

  // 🔹 Items de la proforma
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuotationItemDto)
  readonly items: CreateQuotationItemDto[];
}
