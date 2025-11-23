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
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request, Response } from 'express';

import { AuthGuard } from '@nestjs/passport';
import { Payload } from 'src/core/auth/models/payload.model';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { QuotationsService } from './quotations.service';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { SendQuotationEmailDto } from './dto/send-quotation-email.dto';
import { Quotation } from './entities/quotation.entity';
import { QuotationPdf } from './entities/quotation-pdf.entity';
import { QuotationEmail } from './entities/quotation-email.entity';

@Controller('quotations')
@ApiTags('quotations')
export class QuotationsController {
  constructor(private readonly quotationsService: QuotationsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Crear proforma y asociarla al usuario del token' })
  @ApiCreatedResponse({ description: 'Proforma creada', type: Quotation })
  async create(
    @Body() createQuotationDto: CreateQuotationDto,
    @Req() req: Request & { user: Payload },
  ) {
    const userId = req.user.sub; // 🔹 viene del token JWT

    const quotation = await this.quotationsService.create(
      createQuotationDto,
      userId,
    );

    return {
      ok: true,
      data: quotation,
    };
  }


  @Get()
  @ApiOperation({ summary: 'Listar proformas' })
  @ApiOkResponse({ description: 'Listado de proformas', type: [Quotation] })
  findAll() {
    return this.quotationsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener proforma por ID' })
  @ApiOkResponse({ description: 'Proforma encontrada', type: Quotation })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.quotationsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar proforma' })
  @ApiOkResponse({ description: 'Proforma actualizada', type: Quotation })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateQuotationDto: UpdateQuotationDto,
  ) {
    return this.quotationsService.update(id, updateQuotationDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar proforma' })
  @ApiOkResponse({ description: 'Proforma eliminada' })
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.quotationsService.remove(id);
  }

  /**
   * Genera el PDF en memoria y lo devuelve como respuesta HTTP.
   * GET /quotations/:id/pdf
   */
  @Get(':id/pdf')
  @ApiOperation({ summary: 'Generar y devolver PDF en memoria' })
  @ApiOkResponse({
    description: 'PDF generado',
    content: { 'application/pdf': { schema: { type: 'string', format: 'binary' } } },
  })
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
  @ApiOperation({ summary: 'Generar PDF, guardarlo en disco y registrar metadata' })
  @ApiOkResponse({ description: 'PDF generado y guardado', type: QuotationPdf })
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
  @ApiOperation({ summary: 'Enviar la proforma por correo con PDF adjunto' })
  @ApiOkResponse({ description: 'Envio registrado', type: QuotationEmail })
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
