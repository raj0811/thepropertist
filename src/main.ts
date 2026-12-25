import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useBodyParser('json', { limit: '8mb' });

  app.enableCors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:5174",
      "https://thepropertist-frontend.vercel.app",
      "https://thepropertist.meetraj.online",
      process.env.FRONTEND_URL,
    ].filter(Boolean) as string[],
    credentials: true,
  });

  const port = process.env.PORT ?? 3000;

  await app.listen(port, "0.0.0.0");

  console.log(`Server is Running on PORT: ${port}`);
}

bootstrap();