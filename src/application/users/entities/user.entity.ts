// user.entity.ts

import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Exclude } from 'class-transformer';

import { Profile } from './profile.entity';
import { Role } from '../../../core/auth/models/roles.model';
import { Quotation } from '../../quotations/entities/quotation.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    unique: true,
    comment: 'correo electronico de la cuenta',
  })
  email: string;

  @Exclude()
  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    comment: 'contraseña de la cuenta',
    select: false,
  })
  password: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    default: Role.USER,
    comment: 'rol de la cuenta',
  })
  role: string;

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

  @OneToOne(() => Profile, { cascade: true, nullable: false })
  @JoinColumn({ name: 'perfil_id' })
  profile: Profile;

  // 🔹 Relación con las cotizaciones (quotations)
  @OneToMany(() => Quotation, (quotation) => quotation.user)
  quotations: Quotation[];

  @BeforeInsert()
  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }
}
