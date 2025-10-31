import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AnimalStatus } from '../../common/enums/animal-status.enum';

@Entity('animals')
export class Animal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nome: string;

  @Column({ type: 'int' })
  idade: number;

  @Column({ type: 'text' })
  descricao: string;

  @Column({ nullable: true })
  imagem: string;

  @Column({
    type: 'enum',
    enum: AnimalStatus,
    default: AnimalStatus.DISPONIVEL,
  })
  status: AnimalStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
