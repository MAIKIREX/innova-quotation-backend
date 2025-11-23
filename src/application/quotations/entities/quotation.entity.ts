// quotations/entities/quotation.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Company } from '../../companies/entities/company.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { User } from '../../users/entities/user.entity';
import { QuotationItem } from './quotation-item.entity';
import { QuotationPdf } from './quotation-pdf.entity';
import { QuotationEmail } from './quotation-email.entity';

@Entity('quotations')
export class Quotation {
  @ApiProperty({ description: 'Identificador de la proforma' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ type: () => Company, description: 'Empresa asociada' })
  @ManyToOne(() => Company, (company) => company.quotations, {
    nullable: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @ApiProperty({ description: 'ID de la empresa' })
  @Column({
    type: 'uuid',
    name: 'company_id',
    nullable: false,
  })
  companyId: string;

  @ApiProperty({ type: () => Customer, description: 'Cliente asociado' })
  @ManyToOne(() => Customer, (customer) => customer.quotations, {
    nullable: false,
  })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @ApiProperty({ description: 'ID del cliente' })
  @Column({
    type: 'uuid',
    name: 'customer_id',
    nullable: false,
  })
  customerId: string;

  @ApiProperty({ type: () => User, description: 'Usuario que crea la proforma' })
  @ManyToOne(() => User, (user) => user.quotations, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ApiProperty({ description: 'ID del usuario' })
  @Column({
    type: 'uuid',
    name: 'user_id',
    nullable: false,
  })
  userId: string;

  @ApiProperty({ description: 'Numero de la proforma o cotizacion' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    comment: 'numero de la proforma o cotizacion',
  })
  number: string;

  @ApiProperty({ description: 'Fecha de emision (YYYY-MM-DD)', type: String })
  @Column({
    type: 'date',
    name: 'issue_date',
    nullable: false,
    comment: 'fecha de emision',
  })
  issueDate: string; // o Date, como prefieras manejarlo

  @ApiPropertyOptional({
    description: 'Fecha de vencimiento (YYYY-MM-DD)',
    type: String,
  })
  @Column({
    type: 'date',
    name: 'due_date',
    nullable: true,
    comment: 'fecha de vencimiento',
  })
  dueDate: string | null;

  @ApiProperty({ description: 'Moneda de la proforma', default: 'BOB' })
  @Column({
    type: 'varchar',
    length: 10,
    nullable: false,
    default: 'BOB',
    comment: 'moneda de la proforma',
  })
  currency: string;

  // Totales de venta
  @ApiProperty({
    description: 'Subtotal de venta (suma de items)',
    type: String,
  })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'subtotal_amount',
    default: 0,
    comment: 'subtotal de venta (suma de items)',
  })
  subtotalAmount: string;

  @ApiProperty({ description: 'Descuento total aplicado', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'discount_amount',
    default: 0,
    comment: 'descuento total aplicado',
  })
  discountAmount: string;

  @ApiProperty({ description: 'Monto de IVA', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'tax_iva_amount',
    default: 0,
    comment: 'monto de IVA',
  })
  taxIvaAmount: string;

  @ApiProperty({ description: 'Monto de IT', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'tax_it_amount',
    default: 0,
    comment: 'monto de IT',
  })
  taxItAmount: string;

  @ApiProperty({ description: 'Total final de la proforma', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_amount',
    default: 0,
    comment: 'total final de la proforma',
  })
  totalAmount: string;

  // Totales de costo / ganancias
  @ApiProperty({ description: 'Costo total del proyecto', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_cost',
    default: 0,
    comment: 'costo total del proyecto',
  })
  totalCost: string;

  @ApiProperty({ description: 'Ganancia bruta', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'gross_profit',
    default: 0,
    comment: 'ganancia bruta (total - costo)',
  })
  grossProfit: string;

  @ApiProperty({ description: 'Ganancia neta', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'net_profit',
    default: 0,
    comment: 'ganancia neta (bruta - impuestos)',
  })
  netProfit: string;

  @ApiPropertyOptional({
    description: 'Margen global del proyecto (opcional)',
    type: String,
  })
  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    name: 'global_margin_percent',
    nullable: true,
    comment: 'margen global del proyecto (opcional)',
  })
  globalMarginPercent: string | null;

  @ApiProperty({
    description: 'Estado de la proforma (draft, sent, accepted, rejected)',
    default: 'draft',
  })
  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
    default: 'draft',
    comment: 'estado de la proforma',
  })
  status: string; // draft, sent, accepted, rejected, etc.

  @ApiPropertyOptional({ description: 'Observaciones internas o visibles' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'observaciones internas o visibles',
  })
  notes: string | null;

  @ApiPropertyOptional({ description: 'Condiciones de garantia' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'condiciones de garantia',
  })
  warranty: string | null;

  @ApiPropertyOptional({ description: 'Forma o condiciones de pago' })
  @Column({
    type: 'text',
    name: 'payment_terms',
    nullable: true,
    comment: 'forma o condiciones de pago',
  })
  paymentTerms: string | null;

  @ApiPropertyOptional({ description: 'Lugar de entrega' })
  @Column({
    type: 'text',
    name: 'delivery_place',
    nullable: true,
    comment: 'lugar de entrega',
  })
  deliveryPlace: string | null;

  @ApiProperty({ description: 'Fecha de creacion', type: String })
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualizacion', type: String })
  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updatedAt: Date;

  @ApiProperty({
    type: () => [QuotationItem],
    description: 'Items de la proforma',
  })
  @OneToMany(() => QuotationItem, (item) => item.quotation, {
    cascade: true,
  })
  items: QuotationItem[];

  @ApiProperty({ type: () => [QuotationPdf], description: 'PDFs generados' })
  @OneToMany(() => QuotationPdf, (pdf) => pdf.quotation)
  pdfFiles: QuotationPdf[];

  @ApiProperty({
    type: () => [QuotationEmail],
    description: 'Correos enviados',
  })
  @OneToMany(() => QuotationEmail, (email) => email.quotation)
  emails: QuotationEmail[];
}
