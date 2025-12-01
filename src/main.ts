import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import * as dotenv from 'dotenv';
dotenv.config();

async function bootstrap() {
  let app: any;
  try{
    app = await NestFactory.create(AppModule);
  }catch(error){
    console.error('Error during NestFactory creation:', error);
  }

  await app.listen(process.env.PORT ?? 3000);
}

try{
  bootstrap();
}catch(error){
  console.error('Error during application bootstrap:', error);
}
