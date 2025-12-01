import { Module } from '@nestjs/common';
import { BasicReportService } from './basic-report.service';
import { PrismaServiceModule } from 'src/prismaservice/prisma.module';
import { BasicReportController } from './basic-report.controller';
import { PrinterModule } from '../printer/printer.module';

@Module({
    controllers: [BasicReportController],
    providers: [BasicReportService],
    imports: [PrismaServiceModule, PrinterModule],
})
export class BasicReportModule {}
