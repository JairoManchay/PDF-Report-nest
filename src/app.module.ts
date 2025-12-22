import { Module } from '@nestjs/common';
import { BasicReportModule } from './basic-report/basic-report.module';
import { PrinterModule } from './printer/printer.module';
import { CountrieModule } from './countrie/countrie.module';


@Module({
  imports: [BasicReportModule, PrinterModule, CountrieModule],
  controllers: [],
  providers: [],
})
export class AppModule {}