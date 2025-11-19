// src/application/quotations/quotations.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { QuotationsService } from './quotations.service';
import { QuotationsController } from './quotations.controller';

import { Quotation } from './entities/quotation.entity';
import { QuotationItem } from './entities/quotation-item.entity';
import { QuotationPdf } from './entities/quotation-pdf.entity';
import { QuotationEmail } from './entities/quotation-email.entity';

import { Company } from '../companies/entities/company.entity';
import { Customer } from '../customers/entities/customer.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Quotation,
      QuotationItem,
      QuotationPdf,
      QuotationEmail,
      Company,
      Customer,
      User,
    ]),
  ],
  controllers: [QuotationsController],
  providers: [QuotationsService],
  exports: [QuotationsService],
})
export class QuotationsModule {}
