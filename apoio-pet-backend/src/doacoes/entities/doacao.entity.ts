import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('doacoes')
export class Doacao {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nomeDoador: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valor: number;

  @Column({ nullable: true })
  itemDoado: string;

  @Column({ type: 'date' })
  data: Date;

  @Column({ type: 'text', nullable: true })
  observacao: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
