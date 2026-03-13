import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { BookEntity } from '../books/entities/book.entity';

@Entity('clients')
export class ClientEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @ManyToMany(() => BookEntity, (book) => book.clients)
  purchases: BookEntity[];
}
