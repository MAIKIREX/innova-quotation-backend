// customers/entities/customer.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Quotation } from '../../quotations/entities/quotation.entity';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre del cliente',
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    name: 'nit_ci',
    comment: 'NIT o CI del cliente',
  })
  nitCi: string | null;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
    comment: 'correo del cliente',
  })
  email: string | null;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'telefono del cliente',
  })
  phone: string | null;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'direccion del cliente',
  })
  address: string | null;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'notas internas sobre el cliente',
  })
  notes: string | null;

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

  @OneToMany(() => Quotation, (quotation) => quotation.customer)
  quotations: Quotation[];
}
