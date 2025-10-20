import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DecksService } from './decks.service';
import { DecksController } from './decks.controller';
import { Deck } from './entities/deck.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Deck]),
    AuthModule, // Import AuthModule để sử dụng JwtStrategy
  ],
  controllers: [DecksController],
  providers: [DecksService],
})
export class DecksModule {}
