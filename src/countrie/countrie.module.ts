import { Module } from '@nestjs/common';
import { CountrieService } from './countrie.service';
import { CountrieController } from './countrie.controller';
import { PrismaServiceModule } from 'src/prismaservice/prisma.module';
import { PrinterModule } from 'src/printer/printer.module';

@Module({
  controllers: [CountrieController],
  providers: [CountrieService],
  imports: [PrismaServiceModule, PrinterModule]
})
export class CountrieModule {}
