// quotations/entities/quotation-pdf.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Quotation } from './quotation.entity';

@Entity('quotation_pdfs')
export class QuotationPdf {
  @ApiProperty({ description: 'Identificador del PDF' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ type: () => Quotation, description: 'Proforma asociada' })
  @ManyToOne(() => Quotation, (quotation) => quotation.pdfFiles, {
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

  @ApiProperty({ description: 'Ruta o URL del PDF generado' })
  @Column({
    type: 'text',
    name: 'file_path',
    nullable: false,
    comment: 'ruta o url del pdf generado',
  })
  filePath: string;

  @ApiProperty({ description: 'Fecha de creacion', type: String })
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  createdAt: Date;
}
