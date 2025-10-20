import { Deck } from 'src/decks/entities/deck.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity()
export class Card {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  front: string;

  @Column()
  back: string;

  @Column({ nullable: true })
  example: string;

  @ManyToOne(() => Deck, (deck) => deck.cards, { eager: false })
  @JoinColumn({ name: 'deckId' })
  deck: Deck;

  @Column()
  deckId: string;

  @UpdateDateColumn()
  updatedAt: Date;
}
