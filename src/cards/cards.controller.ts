import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Cards')
@ApiBearerAuth('JWT-auth')
@Controller('decks/:deckId/cards')
@UseGuards(JwtAuthGuard)
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new card in a deck' })
  @ApiParam({ name: 'deckId', description: 'Deck ID' })
  @ApiResponse({ status: 201, description: 'Card successfully created' })
  @ApiResponse({ status: 404, description: 'Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  create(
    @Request() req,
    @Param('deckId') deckId: string,
    @Body() createCardDto: CreateCardDto,
  ) {
    const userId = req.user.id;
    return this.cardsService.create(createCardDto, deckId, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cards in a deck' })
  @ApiParam({ name: 'deckId', description: 'Deck ID' })
  @ApiResponse({ status: 200, description: 'Return all cards in the deck' })
  @ApiResponse({ status: 404, description: 'Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  findAll(@Request() req, @Param('deckId') deckId: string) {
    const userId = req.user.id;
    return this.cardsService.findAll(deckId, userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a card by ID' })
  @ApiParam({ name: 'deckId', description: 'Deck ID' })
  @ApiParam({ name: 'id', description: 'Card ID' })
  @ApiResponse({ status: 200, description: 'Return the card' })
  @ApiResponse({ status: 404, description: 'Card or Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(
    @Request() req,
    @Param('deckId') deckId: string,
    @Param('id') id: string,
  ) {
    const userId = req.user.id;
    const card = await this.cardsService.findOne(id, deckId, userId);
    if (!card) {
      throw new NotFoundException('Card not found');
    }
    return card;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a card' })
  @ApiParam({ name: 'deckId', description: 'Deck ID' })
  @ApiParam({ name: 'id', description: 'Card ID' })
  @ApiResponse({ status: 200, description: 'Card successfully updated' })
  @ApiResponse({ status: 404, description: 'Card or Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Request() req,
    @Param('deckId') deckId: string,
    @Param('id') id: string,
    @Body() updateCardDto: UpdateCardDto,
  ) {
    const userId = req.user.id;
    const card = await this.cardsService.update(
      id,
      deckId,
      userId,
      updateCardDto,
    );
    if (!card) {
      throw new NotFoundException('Card not found');
    }
    return card;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a card' })
  @ApiParam({ name: 'deckId', description: 'Deck ID' })
  @ApiParam({ name: 'id', description: 'Card ID' })
  @ApiResponse({ status: 200, description: 'Card successfully deleted' })
  @ApiResponse({ status: 404, description: 'Card or Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(
    @Request() req,
    @Param('deckId') deckId: string,
    @Param('id') id: string,
  ) {
    const userId = req.user.id;
    const deleted = await this.cardsService.remove(id, deckId, userId);
    if (!deleted) {
      throw new NotFoundException('Card not found');
    }
    return { message: 'Card deleted successfully' };
  }
}
