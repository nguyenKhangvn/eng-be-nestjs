import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardsService } from './cards.service';
import { CardsController } from './cards.controller';
import { Card } from './entities/card.entity';
import { Deck } from '../decks/entities/deck.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Card, Deck]),
    AuthModule, // Import AuthModule để sử dụng JwtStrategy
  ],
  controllers: [CardsController],
  providers: [CardsService],
})
export class CardsModule {}
