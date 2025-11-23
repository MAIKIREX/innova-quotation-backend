// products/entities/product.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { QuotationItem } from '../../quotations/entities/quotation-item.entity';

@Entity('products')
export class Product {
  @ApiProperty({ description: 'Identificador unico del producto' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nombre del producto' })
  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre del producto',
  })
  name: string;

  @ApiPropertyOptional({ description: 'Descripcion del producto' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'descripcion del producto',
  })
  description: string | null;

  @ApiPropertyOptional({ description: 'Unidad de medida (unidad, m, kg, etc)' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'unidad de medida (unidad, m, kg, etc)',
  })
  unit: string | null;

  @ApiPropertyOptional({
    description: 'Costo de referencia actual',
    type: String,
  })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'cost_reference',
    comment: 'costo de referencia actual',
  })
  costReference: string | null;

  @ApiPropertyOptional({
    description: 'Precio de venta sugerido actual',
    type: String,
  })
  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'price_reference',
    comment: 'precio de venta sugerido actual',
  })
  priceReference: string | null;

  @ApiProperty({ description: 'Indica si el producto esta activo' })
  @Column({
    type: 'boolean',
    default: true,
    comment: 'indica si el producto esta activo',
  })
  active: boolean;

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
    description: 'Items de cotizacion asociados',
  })
  @OneToMany(() => QuotationItem, (item) => item.product)
  quotationItems: QuotationItem[];
}
