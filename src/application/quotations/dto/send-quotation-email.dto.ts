// quotations/dto/send-quotation-email.dto.ts
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class SendQuotationEmailDto {
  @IsEmail()
  @MaxLength(150)
  readonly toEmail: string;

  @IsString()
  @MaxLength(200)
  readonly subject: string;

  @IsOptional()
  @IsString()
  readonly body?: string;
}
