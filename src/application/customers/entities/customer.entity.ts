// customers/entities/customer.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Quotation } from '../../quotations/entities/quotation.entity';

@Entity('customers')
export class Customer {
  @ApiProperty({ description: 'Identificador unico del cliente' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nombre del cliente' })
  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre del cliente',
  })
  name: string;

  @ApiPropertyOptional({ description: 'NIT o CI del cliente' })
  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    name: 'nit_ci',
    comment: 'NIT o CI del cliente',
  })
  nitCi: string | null;

  @ApiPropertyOptional({ description: 'Correo del cliente' })
  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
    comment: 'correo del cliente',
  })
  email: string | null;

  @ApiPropertyOptional({ description: 'Telefono del cliente' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'telefono del cliente',
  })
  phone: string | null;

  @ApiPropertyOptional({ description: 'Direccion del cliente' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'direccion del cliente',
  })
  address: string | null;

  @ApiPropertyOptional({ description: 'Notas internas sobre el cliente' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'notas internas sobre el cliente',
  })
  notes: string | null;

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

  @ApiProperty({ type: () => [Quotation], description: 'Cotizaciones del cliente' })
  @OneToMany(() => Quotation, (quotation) => quotation.customer)
  quotations: Quotation[];
}
