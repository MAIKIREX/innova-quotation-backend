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
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Quotation } from './quotation.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('quotation_items')
export class QuotationItem {
  @ApiProperty({ description: 'Identificador del item' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ type: () => Quotation, description: 'Proforma asociada' })
  @ManyToOne(() => Quotation, (quotation) => quotation.items, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'quotation_id' })
  quotation: Quotation;

  @ApiProperty({ description: 'ID de la proforma' })
  @Column({
    type: 'uuid',
    name: 'quotation_id',
    nullable: false,
  })
  quotationId: string;

  @ApiPropertyOptional({ type: () => Product, description: 'Producto asociado' })
  @ManyToOne(() => Product, (product) => product.quotationItems, {
    nullable: true,
  })
  @JoinColumn({ name: 'product_id' })
  product: Product | null;

  @ApiPropertyOptional({ description: 'ID del producto' })
  @Column({
    type: 'uuid',
    name: 'product_id',
    nullable: true,
  })
  productId: string | null;

  @ApiProperty({ description: 'Descripcion visible del item' })
  @Column({
    type: 'text',
    name: 'item_description',
    nullable: false,
    comment: 'descripcion visible del item en la proforma',
  })
  itemDescription: string;

  @ApiProperty({ description: 'Cantidad del item', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 3,
    nullable: false,
    comment: 'cantidad del item',
  })
  quantity: string;

  // Costos internos
  @ApiProperty({ description: 'Costo unitario del item', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'cost_unit',
    nullable: false,
    comment: 'costo unitario del item',
  })
  costUnit: string;

  @ApiProperty({ description: 'Porcentaje de margen aplicado', type: String })
  @Column({
    type: 'numeric',
    precision: 6,
    scale: 2,
    name: 'margin_percent',
    nullable: false,
    comment: 'porcentaje de margen aplicado',
  })
  marginPercent: string;

  @ApiProperty({ description: 'Monto de margen por unidad', type: String })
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
  @ApiProperty({ description: 'Precio de venta unitario', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'sale_unit',
    nullable: false,
    comment: 'precio de venta unitario',
  })
  saleUnit: string;

  @ApiProperty({ description: 'Costo total de la linea', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_cost',
    nullable: false,
    comment: 'costo total de la linea',
  })
  totalCost: string;

  @ApiProperty({ description: 'Venta total de la linea', type: String })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    name: 'total_sale',
    nullable: false,
    comment: 'venta total de la linea',
  })
  totalSale: string;

  @ApiProperty({ description: 'Orden de la linea en la proforma' })
  @Column({
    type: 'int',
    default: 1,
    comment: 'orden de la linea en la proforma',
  })
  order: number;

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
}
