import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // Configuração de CORS
  app.enableCors({
    origin: configService.get('FRONTEND_URL') || 'http://localhost:3001',
    credentials: true,
  });

  // Configuração de validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('Apoio Pet API')
    .setDescription(
      'API REST para plataforma de ações sociais de amparo a animais abandonados',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Autenticação', 'Endpoints de autenticação e registro')
    .addTag('Usuários', 'Gerenciamento de usuários')
    .addTag('Animais', 'Gerenciamento de animais')
    .addTag('Denúncias', 'Gerenciamento de denúncias de maus-tratos')
    .addTag('Doações', 'Gerenciamento de doações')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = configService.get('PORT') || 3000;
  await app.listen(port);

  console.log(`\n🚀 Servidor rodando em: http://localhost:${port}`);
  console.log(`📚 Documentação Swagger: http://localhost:${port}/api/docs\n`);
}

bootstrap();
