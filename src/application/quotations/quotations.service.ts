// src/application/quotations/quotations.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  DeepPartial,
} from 'typeorm';
import * as path from 'path';
import { promises as fs } from 'fs';
import * as puppeteer from 'puppeteer';

import { Quotation } from './entities/quotation.entity';
import { QuotationItem } from './entities/quotation-item.entity';
import { QuotationPdf } from './entities/quotation-pdf.entity';

import { Company } from '../companies/entities/company.entity';
import { Customer } from '../customers/entities/customer.entity';
import { User } from '../users/entities/user.entity';

import {
  CreateQuotationDto,
  QuotationStatus,
} from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';

@Injectable()
export class QuotationsService {
  // Puedes ajustar estos valores si cambian los impuestos
  private readonly IVA_RATE = 0.13;
  private readonly IT_RATE = 0.03;

  constructor(
    @InjectRepository(Quotation)
    private readonly quotationRepository: Repository<Quotation>,
    @InjectRepository(QuotationItem)
    private readonly quotationItemRepository: Repository<QuotationItem>,
    @InjectRepository(QuotationPdf)
    private readonly quotationPdfRepository: Repository<QuotationPdf>,
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Crea una proforma (quotation) con sus items,
   * calculando costos, márgenes, impuestos y ganancias.
   */
  async create(createQuotationDto: CreateQuotationDto): Promise<Quotation> {
    const { companyId, customerId, userId, items } = createQuotationDto;

    if (!items || items.length === 0) {
      throw new BadRequestException('Quotation must have at least one item');
    }

    // Verificar existencia de empresa y cliente
    const [company, customer] = await Promise.all([
      this.companyRepository.findOne({ where: { id: companyId } }),
      this.customerRepository.findOne({ where: { id: customerId } }),
    ]);

    if (!company) {
      throw new NotFoundException(`Company with id "${companyId}" not found`);
    }
    if (!customer) {
      throw new NotFoundException(`Customer with id "${customerId}" not found`);
    }

    // Usuario creador (si lo mandas explícitamente)
    let user: User | null = null;
    if (userId) {
      user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException(`User with id "${userId}" not found`);
      }
    }

    // Cálculos de items
    let subtotalAmount = 0;
    let totalCost = 0;

    const itemPartials: DeepPartial<QuotationItem>[] = items.map(
      (itemDto, index) => {
        const quantity = Number(itemDto.quantity);
        const costUnit = Number(itemDto.costUnit);
        const marginPercent = Number(itemDto.marginPercent);

        if (isNaN(quantity) || quantity <= 0) {
          throw new BadRequestException(
            `Invalid quantity in item ${index + 1}`,
          );
        }
        if (isNaN(costUnit) || costUnit < 0) {
          throw new BadRequestException(
            `Invalid costUnit in item ${index + 1}`,
          );
        }
        if (isNaN(marginPercent) || marginPercent < 0) {
          throw new BadRequestException(
            `Invalid marginPercent in item ${index + 1}`,
          );
        }

        const marginAmount = costUnit * (marginPercent / 100);
        const saleUnit = costUnit + marginAmount;

        const totalCostLine = costUnit * quantity;
        const totalSaleLine = saleUnit * quantity;

        subtotalAmount += totalSaleLine;
        totalCost += totalCostLine;

        const partial: DeepPartial<QuotationItem> = {
          productId: itemDto.productId ?? null,
          itemDescription: itemDto.itemDescription,
          quantity: quantity.toString(),
          costUnit: costUnit.toFixed(2),
          marginPercent: marginPercent.toFixed(2),
          marginAmount: marginAmount.toFixed(2),
          saleUnit: saleUnit.toFixed(2),
          totalCost: totalCostLine.toFixed(2),
          totalSale: totalSaleLine.toFixed(2),
          order:
            itemDto.order !== undefined && itemDto.order !== null
              ? itemDto.order
              : index + 1,
        };

        return partial;
      },
    );

    // Descuento (si mandas algo desde el frontend; si no, 0)
    const discountAmount = Number(createQuotationDto.discountAmount ?? 0);
    const totalAmount = subtotalAmount - discountAmount;

    // IVA e IT: si no los mandas, se calculan
    const taxIvaAmount =
      createQuotationDto.taxIvaAmount !== undefined
        ? Number(createQuotationDto.taxIvaAmount)
        : totalAmount * this.IVA_RATE;

    const taxItAmount =
      createQuotationDto.taxItAmount !== undefined
        ? Number(createQuotationDto.taxItAmount)
        : totalAmount * this.IT_RATE;

    // Ganancias
    const grossProfit = totalAmount - totalCost;
    const netProfit = grossProfit - (taxIvaAmount + taxItAmount);
    const globalMarginPercent =
      totalCost > 0 ? (grossProfit / totalCost) * 100 : 0;

    const status =
      createQuotationDto.status !== undefined
        ? createQuotationDto.status
        : QuotationStatus.DRAFT;

    const quotationPartial: DeepPartial<Quotation> = {
      companyId,
      customerId,
      userId: user ? user.id : undefined,
      number: createQuotationDto.number,
      issueDate: createQuotationDto.issueDate,
      dueDate: createQuotationDto.dueDate ?? null,
      currency: createQuotationDto.currency,
      notes: createQuotationDto.notes ?? null,
      warranty: createQuotationDto.warranty ?? null,
      paymentTerms: createQuotationDto.paymentTerms ?? null,
      deliveryPlace: createQuotationDto.deliveryPlace ?? null,
      status,

      subtotalAmount: subtotalAmount.toFixed(2),
      discountAmount: discountAmount.toFixed(2),
      taxIvaAmount: taxIvaAmount.toFixed(2),
      taxItAmount: taxItAmount.toFixed(2),
      totalAmount: totalAmount.toFixed(2),

      totalCost: totalCost.toFixed(2),
      grossProfit: grossProfit.toFixed(2),
      netProfit: netProfit.toFixed(2),
      globalMarginPercent: globalMarginPercent.toFixed(2),

      items: itemPartials,
    };

    const quotation = this.quotationRepository.create(quotationPartial);
    return this.quotationRepository.save(quotation);
  }

  async findAll(): Promise<Quotation[]> {
    return this.quotationRepository.find({
      relations: {
        company: true,
        customer: true,
        user: {
          profile: true,
        },
        items: true,
        pdfFiles: true,
        emails: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<Quotation> {
    const quotation = await this.quotationRepository.findOne({
      where: { id },
      relations: {
        company: true,
        customer: true,
        user: {
          profile: true,
        },
        items: true,
        pdfFiles: true,
        emails: true,
      },
    });

    if (!quotation) {
      throw new NotFoundException(`Quotation with id "${id}" not found`);
    }

    return quotation;
  }

  async update(
    id: string,
    updateQuotationDto: UpdateQuotationDto,
  ): Promise<Quotation> {
    const quotation = await this.findOne(id);

    // Por simplicidad, solo actualizamos cabecera (no items).
    if (updateQuotationDto.number !== undefined) {
      quotation.number = updateQuotationDto.number;
    }
    if (updateQuotationDto.issueDate !== undefined) {
      quotation.issueDate = updateQuotationDto.issueDate;
    }
    if (updateQuotationDto.dueDate !== undefined) {
      quotation.dueDate = updateQuotationDto.dueDate ?? null;
    }
    if (updateQuotationDto.currency !== undefined) {
      quotation.currency = updateQuotationDto.currency;
    }
    if (updateQuotationDto.status !== undefined) {
      quotation.status = updateQuotationDto.status;
    }
    if (updateQuotationDto.notes !== undefined) {
      quotation.notes = updateQuotationDto.notes ?? null;
    }
    if (updateQuotationDto.warranty !== undefined) {
      quotation.warranty = updateQuotationDto.warranty ?? null;
       }
    if (updateQuotationDto.paymentTerms !== undefined) {
      quotation.paymentTerms = updateQuotationDto.paymentTerms ?? null;
    }
    if (updateQuotationDto.deliveryPlace !== undefined) {
      quotation.deliveryPlace = updateQuotationDto.deliveryPlace ?? null;
    }

    // Si luego quieres recalcular totales aquí, lo hacemos.
    return this.quotationRepository.save(quotation);
  }

  async remove(id: string): Promise<void> {
    const quotation = await this.findOne(id);
    await this.quotationRepository.remove(quotation);
  }

  /**
   * Construye el HTML de la proforma.
   * Aquí puedes ir ajustando para que se parezca a tu diseño original.
   */
  private buildQuotationHtml(quotation: Quotation): string {
    const company = quotation.company;
    const customer = quotation.customer;
    const items = quotation.items ?? [];

    const formatMoney = (value: string | number) => {
      const num = typeof value === 'string' ? Number(value) : value;
      if (isNaN(num)) return '';
      return num.toFixed(2);
    };

    const issueDate = quotation.issueDate ?? '';
    const dueDate = quotation.dueDate ?? '';

    const itemsRows = items
      .map(
        (item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.itemDescription}</td>
        <td style="text-align:right;">${item.quantity}</td>
        <td style="text-align:right;">${formatMoney(item.saleUnit)}</td>
        <td style="text-align:right;">${formatMoney(item.totalSale)}</td>
      </tr>
    `,
      )
      .join('');

    return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Proforma ${quotation.number}</title>
      <style>
        * {
          box-sizing: border-box;
          font-family: Arial, Helvetica, sans-serif;
        }
        body {
          margin: 20px;
          font-size: 12px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .company-info {
          font-size: 12px;
        }
        .company-name {
          font-size: 16px;
          font-weight: bold;
        }
        .doc-title {
          font-size: 18px;
          font-weight: bold;
          text-align: right;
        }
        .section-title {
          font-weight: bold;
          margin-top: 12px;
          margin-bottom: 4px;
          font-size: 13px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 8px;
        }
        th, td {
          border: 1px solid #444;
          padding: 4px 6px;
        }
        th {
          background-color: #f0f0f0;
        }
        .text-right {
          text-align: right;
        }
        .totals {
          margin-top: 10px;
          width: 40%;
          margin-left: 60%;
        }
        .totals td {
          border: none;
          padding: 2px 4px;
        }
        .footer-section {
          margin-top: 14px;
          font-size: 11px;
        }
        .thanks {
          margin-top: 20px;
          text-align: center;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-info">
          <div class="company-name">${company?.name ?? ''}</div>
          <div>${company?.address ?? ''}</div>
          <div>Tel: ${company?.phone ?? ''}</div>
          <div>Email: ${company?.email ?? ''}</div>
          <div>NIT: ${company?.nit ?? ''}</div>
        </div>
        <div class="doc-title">
          PROFORMA<br/>
          <span style="font-size: 12px;">Nº ${quotation.number}</span><br/>
          <span style="font-size: 12px;">Fecha: ${issueDate}</span><br/>
          <span style="font-size: 12px;">Vencimiento: ${dueDate || '-'}</span>
        </div>
      </div>

      <div>
        <div class="section-title">Datos del Cliente</div>
        <div><strong>Nombre/Razón Social:</strong> ${customer?.name ?? ''}</div>
        <div><strong>NIT/CI:</strong> ${customer?.nitCi ?? ''}</div>
        <div><strong>Teléfono:</strong> ${customer?.phone ?? ''}</div>
        <div><strong>Dirección:</strong> ${customer?.address ?? ''}</div>
      </div>

      <div class="section-title">Detalle de la Proforma</div>
      <table>
        <thead>
          <tr>
            <th style="width: 5%;">#</th>
            <th>Descripción</th>
            <th style="width: 12%;">Cant.</th>
            <th style="width: 18%;">P. Unitario</th>
            <th style="width: 18%;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
      </table>

      <table class="totals">
        <tr>
          <td class="text-right"><strong>Subtotal:</strong></td>
          <td class="text-right">${formatMoney(quotation.subtotalAmount)}</td>
        </tr>
        <tr>
          <td class="text-right"><strong>Descuento:</strong></td>
          <td class="text-right">${formatMoney(quotation.discountAmount)}</td>
        </tr>
        <tr>
          <td class="text-right"><strong>IVA 13%:</strong></td>
          <td class="text-right">${formatMoney(quotation.taxIvaAmount)}</td>
        </tr>
        <tr>
          <td class="text-right"><strong>IT 3%:</strong></td>
          <td class="text-right">${formatMoney(quotation.taxItAmount)}</td>
        </tr>
        <tr>
          <td class="text-right"><strong>Total:</strong></td>
          <td class="text-right">${formatMoney(quotation.totalAmount)}</td>
        </tr>
      </table>

      <div class="footer-section">
        <div class="section-title">Observaciones</div>
        <div>${quotation.notes ?? ''}</div>
      </div>

      <div class="footer-section">
        <div class="section-title">Garantía</div>
        <div>${quotation.warranty ?? ''}</div>
      </div>

      <div class="footer-section">
        <div class="section-title">Forma de Pago</div>
        <div>${quotation.paymentTerms ?? ''}</div>
      </div>

      <div class="footer-section">
        <div class="section-title">Lugar de Entrega</div>
        <div>${quotation.deliveryPlace ?? ''}</div>
      </div>

      <div class="thanks">
        ¡Gracias por su preferencia!
      </div>
    </body>
    </html>
    `;
  }

  /**
   * Genera un PDF en memoria (Buffer) a partir de la proforma.
   */
  async generatePdfBuffer(id: string): Promise<Buffer> {
    const quotation = await this.findOne(id);

    if (!quotation.items || quotation.items.length === 0) {
      throw new BadRequestException(
        'Quotation has no items. Cannot generate PDF.',
      );
    }

    const html = this.buildQuotationHtml(quotation);

    const browser = await puppeteer.launch({
      headless: true,
    });

    try {
      const page = await browser.newPage();
      await page.setContent(html, {
        waitUntil: 'networkidle0',
      });

      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '10mm',
          right: '10mm',
          bottom: '10mm',
          left: '10mm',
        },
      });

      return Buffer.from(pdfBuffer);
    } finally {
      await browser.close();
    }
  }

  /**
   * Genera el PDF, lo guarda en disco y registra un QuotationPdf.
   */
  async generatePdfAndSave(id: string): Promise<QuotationPdf> {
    const quotation = await this.findOne(id);
    const pdfBuffer = await this.generatePdfBuffer(id);

    const folderPath = path.join(process.cwd(), 'storage', 'quotations');
    await fs.mkdir(folderPath, { recursive: true });

    const safeNumber = quotation.number.replace(/[^a-zA-Z0-9_-]/g, '_');
    const fileName = `quotation-${safeNumber}-${quotation.id}.pdf`;
    const filePath = path.join(folderPath, fileName);

    await fs.writeFile(filePath, pdfBuffer);

    const record = this.quotationPdfRepository.create({
      quotationId: quotation.id,
      filePath,
    });

    return this.quotationPdfRepository.save(record);
  }
}
