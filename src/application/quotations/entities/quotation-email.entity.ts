// quotations/entities/quotation-email.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Quotation } from './quotation.entity';
import { User } from '../../users/entities/user.entity';

@Entity('quotation_emails')
export class QuotationEmail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Quotation, (quotation) => quotation.emails, {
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

  @Column({
    type: 'varchar',
    length: 150,
    name: 'to_email',
    nullable: false,
    comment: 'correo destinatario',
  })
  toEmail: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
    comment: 'asunto del correo',
  })
  subject: string;

  @Column({
    type: 'text',
    name: 'body_preview',
    nullable: true,
    comment: 'resumen del cuerpo del correo',
  })
  bodyPreview: string | null;

  @ManyToOne(() => User, (user) => user.quotations, {
    nullable: true,
  })
  @JoinColumn({ name: 'sent_by_user_id' })
  sentByUser: User | null;

  @Column({
    type: 'uuid',
    name: 'sent_by_user_id',
    nullable: true,
  })
  sentByUserId: string | null;

  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'sent_at',
  })
  sentAt: Date;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: false,
    default: 'success',
    comment: 'estado del envio (success, error)',
  })
  status: string;

  @Column({
    type: 'text',
    name: 'error_detail',
    nullable: true,
    comment: 'detalle de error, si fallo el envio',
  })
  errorDetail: string | null;
}
