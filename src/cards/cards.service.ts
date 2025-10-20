import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { Card } from './entities/card.entity';
import { Deck } from '../decks/entities/deck.entity';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private cardsRepository: Repository<Card>,
    @InjectRepository(Deck)
    private decksRepository: Repository<Deck>,
  ) {}

  async create(
    createCardDto: CreateCardDto,
    deckId: string,
    userId: string,
  ): Promise<Card> {
    // Verify deck belongs to user
    const deck = await this.decksRepository.findOne({
      where: { id: deckId, userId: userId },
    });

    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    const card = this.cardsRepository.create({
      ...createCardDto,
      deckId: deckId,
    });

    return this.cardsRepository.save(card);
  }

  async findAll(deckId: string, userId: string): Promise<Card[]> {
    // Verify deck belongs to user
    const deck = await this.decksRepository.findOne({
      where: { id: deckId, userId: userId },
    });

    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    return this.cardsRepository.find({
      where: { deckId: deckId },
    });
  }

  async findOne(
    id: string,
    deckId: string,
    userId: string,
  ): Promise<Card | null> {
    // Verify deck belongs to user
    const deck = await this.decksRepository.findOne({
      where: { id: deckId, userId: userId },
    });

    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    return this.cardsRepository.findOne({
      where: { id, deckId: deckId },
    });
  }

  async update(
    id: string,
    deckId: string,
    userId: string,
    updateCardDto: UpdateCardDto,
  ): Promise<Card | null> {
    const card = await this.findOne(id, deckId, userId);
    if (!card) return null;

    await this.cardsRepository.update(id, updateCardDto);
    return this.findOne(id, deckId, userId);
  }

  async remove(id: string, deckId: string, userId: string): Promise<boolean> {
    const card = await this.findOne(id, deckId, userId);
    if (!card) return false;

    await this.cardsRepository.delete(id);
    return true;
  }
}
