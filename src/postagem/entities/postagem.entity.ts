import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Tema } from '../../tema/entities/tema.entity';

@Entity({ name: 'tb_postagens' })
export class Postagem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  titulo: string;

  @Column({ length: 1000, nullable: false })
  texto: string;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  data: Date;

  @ManyToOne(() => Tema, (tema) => tema.postagens, {
    onDelete: 'CASCADE',
  })
  tema: Tema;
}