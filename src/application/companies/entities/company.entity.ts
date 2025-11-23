// companies/entities/company.entity.ts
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

@Entity('companies')
export class Company {
  @ApiProperty({ description: 'Identificador unico de la empresa' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nombre de la empresa' })
  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'nombre de la empresa',
  })
  name: string;

  @ApiPropertyOptional({ description: 'NIT de la empresa' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'NIT de la empresa',
  })
  nit: string | null;

  @ApiPropertyOptional({ description: 'Direccion de la empresa' })
  @Column({
    type: 'text',
    nullable: true,
    comment: 'direccion de la empresa',
  })
  address: string | null;

  @ApiPropertyOptional({ description: 'Telefono de la empresa' })
  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'telefono de la empresa',
  })
  phone: string | null;

  @ApiPropertyOptional({ description: 'Correo de la empresa' })
  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
    comment: 'correo de la empresa',
  })
  email: string | null;

  @ApiPropertyOptional({ description: 'Ciudad de la empresa' })
  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'ciudad',
  })
  city: string | null;

  @ApiPropertyOptional({ description: 'Pais de la empresa' })
  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: 'pais',
  })
  country: string | null;

  @ApiPropertyOptional({ description: 'URL del logo' })
  @Column({
    type: 'text',
    nullable: true,
    name: 'logo_url',
    comment: 'url del logo de la empresa',
  })
  logoUrl: string | null;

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

  @ApiProperty({ type: () => [Quotation], description: 'Cotizaciones asociadas' })
  @OneToMany(() => Quotation, (quotation) => quotation.company)
  quotations: Quotation[];
}
