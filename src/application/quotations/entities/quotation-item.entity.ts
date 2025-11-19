// quotations/entities/quotation-item.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Quotation } from './quotation.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('quotation_items')
export class QuotationItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Quotation, (quotation) => quotation.items, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'quotation_id' })
  quotation: Quotation;

  @Column({
    type: 'uuid',
    name: 'quotation_id',
    nullable: false,
  })
  quotationId: string;

  @ManyToOne(() => Product, (product) => product.quotationItems, {
    nullable: true,
  })
  @JoinColumn({ name: 'product_id' })
  product: Product | null;

  @Column({
    type: 'uuid',
    name: 'product_id',
    nullable: true,
  })
  productId: string | null;

  @Column({
    type: 'text',
    name: 'item_description',
    nullable: false,
    comment: 'descripcion visible del item en la proforma',
  })
  itemDescription: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 3,
    nullable: false,
    comment: 'cantidad del item',
  })
  quantity: string;

  // Costos internos
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'cost_unit',
    nullable: false,
    comment: 'costo unitario del item',
  })
  costUnit: string;

  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    name: 'margin_percent',
    nullable: false,
    comment: 'porcentaje de margen aplicado',
  })
  marginPercent: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'margin_amount',
    nullable: false,
    comment: 'monto de margen por unidad',
  })
  marginAmount: string;

  // Precio de venta y totales
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'sale_unit',
    nullable: false,
    comment: 'precio de venta unitario',
  })
  saleUnit: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_cost',
    nullable: false,
    comment: 'costo total de la linea',
  })
  totalCost: string;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_sale',
    nullable: false,
    comment: 'venta total de la linea',
  })
  totalSale: string;

  @Column({
    type: 'int',
    default: 1,
    comment: 'orden de la linea en la proforma',
  })
  order: number;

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
}
