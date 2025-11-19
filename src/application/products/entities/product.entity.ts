// products/entities/product.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { QuotationItem } from '../../quotations/entities/quotation-item.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre del producto',
  })
  name: string;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'descripcion del producto',
  })
  description: string | null;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'unidad de medida (unidad, m, kg, etc)',
  })
  unit: string | null;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'cost_reference',
    comment: 'costo de referencia actual',
  })
  costReference: string | null;

  @Column({
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
    name: 'price_reference',
    comment: 'precio de venta sugerido actual',
  })
  priceReference: string | null;

  @Column({
    type: 'boolean',
    default: true,
    comment: 'indica si el producto esta activo',
  })
  active: boolean;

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

  @OneToMany(() => QuotationItem, (item) => item.product)
  quotationItems: QuotationItem[];
}
