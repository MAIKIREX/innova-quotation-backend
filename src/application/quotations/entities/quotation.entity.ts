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
import { Company } from '../../companies/entities/company.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { User } from '../../users/entities/user.entity';
import { QuotationItem } from './quotation-item.entity';
import { QuotationPdf } from './quotation-pdf.entity';
import { QuotationEmail } from './quotation-email.entity';

@Entity('quotations')
export class Quotation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Company, (company) => company.quotations, {
    nullable: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({
    type: 'uuid',
    name: 'company_id',
    nullable: false,
  })
  companyId: string;

  @ManyToOne(() => Customer, (customer) => customer.quotations, {
    nullable: false,
  })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({
    type: 'uuid',
    name: 'customer_id',
    nullable: false,
  })
  customerId: string;

  @ManyToOne(() => User, (user) => user.quotations, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({
    type: 'uuid',
    name: 'user_id',
    nullable: false,
  })
  userId: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    comment: 'numero de la proforma o cotizacion',
  })
  number: string;

  @Column({
    type: 'date',
    name: 'issue_date',
    nullable: false,
    comment: 'fecha de emision',
  })
  issueDate: string; // o Date, como prefieras manejarlo

  @Column({
    type: 'date',
    name: 'due_date',
    nullable: true,
    comment: 'fecha de vencimiento',
  })
  dueDate: string | null;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: false,
    default: 'BOB',
    comment: 'moneda de la proforma',
  })
  currency: string;

  // Totales de venta
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'subtotal_amount',
    default: 0,
    comment: 'subtotal de venta (suma de items)',
  })
  subtotalAmount: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'discount_amount',
    default: 0,
    comment: 'descuento total aplicado',
  })
  discountAmount: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'tax_iva_amount',
    default: 0,
    comment: 'monto de IVA',
  })
  taxIvaAmount: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'tax_it_amount',
    default: 0,
    comment: 'monto de IT',
  })
  taxItAmount: string;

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
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_cost',
    default: 0,
    comment: 'costo total del proyecto',
  })
  totalCost: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'gross_profit',
    default: 0,
    comment: 'ganancia bruta (total - costo)',
  })
  grossProfit: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'net_profit',
    default: 0,
    comment: 'ganancia neta (bruta - impuestos)',
  })
  netProfit: string;

  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    name: 'global_margin_percent',
    nullable: true,
    comment: 'margen global del proyecto (opcional)',
  })
  globalMarginPercent: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
    default: 'draft',
    comment: 'estado de la proforma',
  })
  status: string; // draft, sent, accepted, rejected, etc.

  @Column({
    type: 'text',
    nullable: true,
    comment: 'observaciones internas o visibles',
  })
  notes: string | null;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'condiciones de garantia',
  })
  warranty: string | null;

  @Column({
    type: 'text',
    name: 'payment_terms',
    nullable: true,
    comment: 'forma o condiciones de pago',
  })
  paymentTerms: string | null;

  @Column({
    type: 'text',
    name: 'delivery_place',
    nullable: true,
    comment: 'lugar de entrega',
  })
  deliveryPlace: string | null;

  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updatedAt: Date;

  @OneToMany(() => QuotationItem, (item) => item.quotation, {
    cascade: true,
  })
  items: QuotationItem[];

  @OneToMany(() => QuotationPdf, (pdf) => pdf.quotation)
  pdfFiles: QuotationPdf[];

  @OneToMany(() => QuotationEmail, (email) => email.quotation)
  emails: QuotationEmail[];
}
