import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateDeckDto } from './dto/create-deck.dto';
import { UpdateDeckDto } from './dto/update-deck.dto';
import { Repository } from 'typeorm';
import { Deck } from './entities/deck.entity';

@Injectable()
export class DecksService {
  constructor(
    @InjectRepository(Deck)
    private decksRepository: Repository<Deck>,
  ) {}
  async create(createDeckDto: CreateDeckDto, userId: string): Promise<Deck> {
    const newDeck = this.decksRepository.create({
      ...createDeckDto,
      userId: userId,
    });

    return this.decksRepository.save(newDeck);
  }

  async findAll(userId: string): Promise<Deck[]> {
    return this.decksRepository.find({
      where: { userId: userId },
      relations: ['cards'],
    });
  }

  async findOne(id: string, userId: string): Promise<Deck | null> {
    return this.decksRepository.findOne({
      where: { id, userId: userId },
      relations: ['cards'],
    });
  }

  async update(
    id: string,
    userId: string,
    updateDeckDto: UpdateDeckDto,
  ): Promise<Deck | null> {
    const deck = await this.findOne(id, userId);
    if (!deck) return null;

    await this.decksRepository.update(id, updateDeckDto);
    return this.findOne(id, userId);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const deck = await this.findOne(id, userId);
    if (!deck) return false;

    await this.decksRepository.delete(id);
    return true;
  }
}
