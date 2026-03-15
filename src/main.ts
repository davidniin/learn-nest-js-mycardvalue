import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
       whitelist: true // added to remove any properties that are not defined in the DTO when user do a call!
    })
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
