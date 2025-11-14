import 'reflect-metadata';
import express from 'express';
import { json } from 'body-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = express();
  app.use(json());

  // Basic routing glue - controllers registered manually
  const module = new AppModule();
  module.registerRoutes(app);

  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`Backend listening on ${port}`));
}

bootstrap();
