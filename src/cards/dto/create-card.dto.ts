import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCardDto {
  @ApiProperty({ example: 'Hello', description: 'Front side of the card (English word/phrase)' })
  front: string;

  @ApiProperty({ example: 'Xin chào', description: 'Back side of the card (Vietnamese translation)' })
  back: string;

  @ApiPropertyOptional({ example: 'Hello, how are you?', description: 'Example sentence' })
  example?: string;
}
