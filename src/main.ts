import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  app.setGlobalPrefix('api');

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('English Learning API')
    .setDescription('API for managing flashcard decks and cards for English learning')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Authentication', 'User authentication endpoints')
    .addTag('Decks', 'Deck management endpoints')
    .addTag('Cards', 'Card management endpoints')
    .addTag('Users', 'User management endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'English Learning API Docs',
    customCss: '.swagger-ui .topbar { display: none }',
  });

  const PORT = process.env.PORT || 3000;

  await app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/api`);
    console.log(`Swagger docs available at http://localhost:${PORT}/api/docs`);
  });
}
bootstrap();
