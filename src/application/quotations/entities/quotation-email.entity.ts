// quotations/entities/quotation-email.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Quotation } from './quotation.entity';
import { User } from '../../users/entities/user.entity';

@Entity('quotation_emails')
export class QuotationEmail {
  @ApiProperty({ description: 'Identificador del envio de correo' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ type: () => Quotation, description: 'Proforma asociada' })
  @ManyToOne(() => Quotation, (quotation) => quotation.emails, {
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

  @ApiProperty({ description: 'Correo destinatario' })
  @Column({
    type: 'varchar',
    length: 150,
    name: 'to_email',
    nullable: false,
    comment: 'correo destinatario',
  })
  toEmail: string;

  @ApiProperty({ description: 'Asunto del correo' })
  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'asunto del correo',
  })
  subject: string;

  @ApiPropertyOptional({ description: 'Resumen del cuerpo del correo' })
  @Column({
    type: 'text',
    name: 'body_preview',
    nullable: true,
    comment: 'resumen del cuerpo del correo',
  })
  bodyPreview: string | null;

  @ApiPropertyOptional({
    type: () => User,
    description: 'Usuario que envio el correo',
  })
  @ManyToOne(() => User, (user) => user.quotations, {
    nullable: true,
  })
  @JoinColumn({ name: 'sent_by_user_id' })
  sentByUser: User | null;

  @ApiPropertyOptional({ description: 'ID del usuario que envio el correo' })
  @Column({
    type: 'uuid',
    name: 'sent_by_user_id',
    nullable: true,
  })
  sentByUserId: string | null;

  @ApiProperty({ description: 'Fecha de envio', type: String })
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'sent_at',
  })
  sentAt: Date;

  @ApiProperty({ description: 'Estado del envio (success, error)' })
  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
    default: 'success',
    comment: 'estado del envio (success, error)',
  })
  status: string;

  @ApiPropertyOptional({ description: 'Detalle de error, si fallo el envio' })
  @Column({
    type: 'text',
    name: 'error_detail',
    nullable: true,
    comment: 'detalle de error, si fallo el envio',
  })
  errorDetail: string | null;
}
