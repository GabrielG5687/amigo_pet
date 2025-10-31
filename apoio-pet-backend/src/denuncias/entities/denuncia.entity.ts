
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DenunciaStatus } from '../../common/enums/denuncia-status.enum';

@Entity('denuncias')
export class Denuncia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  descricao: string;

  @Column()
  local: string;

  @Column({ type: 'date' })
  data: Date;

  @Column({
    type: 'enum',
    enum: DenunciaStatus,
    default: DenunciaStatus.PENDENTE,
  })
  status: DenunciaStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
