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
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DecksService } from './decks.service';
import { CreateDeckDto } from './dto/create-deck.dto';
import { UpdateDeckDto } from './dto/update-deck.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@ApiTags('Decks')
@ApiBearerAuth('JWT-auth')
@Controller('decks')
@UseGuards(JwtAuthGuard)
export class DecksController {
  constructor(private readonly decksService: DecksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new deck' })
  @ApiResponse({ status: 201, description: 'Deck successfully created' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  create(@Request() req, @Body() createDeckDto: CreateDeckDto) {
    const userId = req.user.id;
    return this.decksService.create(createDeckDto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all decks for current user' })
  @ApiResponse({ status: 200, description: 'Return all user decks' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  findAll(@Request() req) {
    const userId = req.user.id;
    return this.decksService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a deck by ID' })
  @ApiResponse({ status: 200, description: 'Return the deck' })
  @ApiResponse({ status: 404, description: 'Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Request() req, @Param('id') id: string) {
    const userId = req.user.id;
    const deck = await this.decksService.findOne(id, userId);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }
    return deck;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a deck' })
  @ApiResponse({ status: 200, description: 'Deck successfully updated' })
  @ApiResponse({ status: 404, description: 'Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateDeckDto: UpdateDeckDto,
  ) {
    const userId = req.user.id;
    const deck = await this.decksService.update(id, userId, updateDeckDto);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }
    return deck;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a deck' })
  @ApiResponse({ status: 200, description: 'Deck successfully deleted' })
  @ApiResponse({ status: 404, description: 'Deck not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Request() req, @Param('id') id: string) {
    const userId = req.user.id;
    const deleted = await this.decksService.remove(id, userId);
    if (!deleted) {
      throw new NotFoundException('Deck not found');
    }
    return { message: 'Deck deleted successfully' };
  }
}
