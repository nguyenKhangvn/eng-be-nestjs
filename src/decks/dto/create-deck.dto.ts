import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDeckDto {
  @ApiProperty({ example: 'English Vocabulary', description: 'Name of the deck' })
  name: string;

  @ApiPropertyOptional({ example: 'Basic English words', description: 'Description of the deck' })
  description?: string;
}
