// quotations/dto/send-quotation-email.dto.ts
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SendQuotationEmailDto {
  @ApiProperty({ example: 'cliente@correo.com', maxLength: 150 })
  @IsEmail()
  @MaxLength(150)
  readonly toEmail: string;

  @ApiProperty({ example: 'Proforma N° PF-2025-001', maxLength: 200 })
  @IsString()
  @MaxLength(200)
  readonly subject: string;

  @ApiPropertyOptional({ example: 'Estimado cliente, adjuntamos la proforma solicitada.' })
  @IsOptional()
  @IsString()
  readonly body?: string;
}
