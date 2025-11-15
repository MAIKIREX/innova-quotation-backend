// src/main.ts
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global desde ENV (carga por @nestjs/config) — simple fallback:
  const prefix = process.env.PATH_SUBDOMAIN || 'api';
  app.setGlobalPrefix(prefix);

  // Validación/transformación de DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,         // quita propiedades no declaradas en DTO
    forbidNonWhitelisted: true,
    transform: true,         // convierte tipos según DTOs
    transformOptions: {
        enableImplicitConversion: true,
      },
  }));

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  app.enableCors();          // ajusta orígenes según tu caso
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}
bootstrap();