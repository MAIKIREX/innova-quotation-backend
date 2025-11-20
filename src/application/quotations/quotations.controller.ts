// src/application/quotations/quotations.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import { Response } from 'express';

import { QuotationsService } from './quotations.service';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { SendQuotationEmailDto } from './dto/send-quotation-email.dto';

@Controller('quotations')
export class QuotationsController {
  constructor(private readonly quotationsService: QuotationsService) {}

  @Post()
  create(@Body() createQuotationDto: CreateQuotationDto) {
    // Más adelante puedes tomar el userId del token (req.user.sub) y
    // sobreescribir createQuotationDto.userId si lo deseas.
    return this.quotationsService.create(createQuotationDto);
  }

  @Get()
  findAll() {
    return this.quotationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.quotationsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateQuotationDto: UpdateQuotationDto,
  ) {
    return this.quotationsService.update(id, updateQuotationDto);
  }

  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.quotationsService.remove(id);
  }

  /**
   * Genera el PDF en memoria y lo devuelve como respuesta HTTP.
   * GET /quotations/:id/pdf
   */
  @Get(':id/pdf')
  async getPdf(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Res() res: Response,
  ) {
    const pdfBuffer = await this.quotationsService.generatePdfBuffer(id);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="quotation-${id}.pdf"`,
      'Content-Length': pdfBuffer.length,
    });

    res.end(pdfBuffer);
  }

  /**
   * Genera el PDF, lo guarda en disco y registra en quotation_pdfs.
   * POST /quotations/:id/pdf
   */
  @Post(':id/pdf')
  async generateAndSavePdf(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    const record = await this.quotationsService.generatePdfAndSave(id);
    return {
      ok: true,
      id: record.id,
      quotationId: record.quotationId,
      filePath: record.filePath,
      createdAt: record.createdAt,
    };
  }

  /**
   * Envía la proforma por correo con el PDF adjunto
   * y registra el envío en quotation_emails.
   *
   * POST /quotations/:id/send-email
   * Body:
   * {
   *   "toEmail": "cliente@correo.com",
   *   "subject": "Proforma N° 0001/2025",
   *   "body": "Texto opcional del correo"
   * }
   */
  @Post(':id/send-email')
  async sendEmail(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: SendQuotationEmailDto,
  ) {
    // Si más adelante tienes auth, aquí podrías pasar el sentByUserId:
    // const userId = req.user.sub;
    // const emailRecord = await this.quotationsService.sendQuotationByEmail(id, dto, userId);

    const emailRecord = await this.quotationsService.sendQuotationByEmail(id, dto);

    return {
      ok: true,
      id: emailRecord.id,
      quotationId: emailRecord.quotationId,
      toEmail: emailRecord.toEmail,
      subject: emailRecord.subject,
      bodyPreview: emailRecord.bodyPreview,
      status: emailRecord.status,
      errorDetail: emailRecord.errorDetail,
      sentAt: emailRecord.sentAt,
    };
  }
}
