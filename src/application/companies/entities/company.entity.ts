// companies/entities/company.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Quotation } from '../../quotations/entities/quotation.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre de la empresa',
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'NIT de la empresa',
  })
  nit: string | null;

  @Column({
    type: 'text',
    nullable: true,
    comment: 'direccion de la empresa',
  })
  address: string | null;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'telefono de la empresa',
  })
  phone: string | null;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
    comment: 'correo de la empresa',
  })
  email: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'ciudad',
  })
  city: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'pais',
  })
  country: string | null;

  @Column({
    type: 'text',
    nullable: true,
    name: 'logo_url',
    comment: 'url del logo de la empresa',
  })
  logoUrl: string | null;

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

  @OneToMany(() => Quotation, (quotation) => quotation.company)
  quotations: Quotation[];
}
