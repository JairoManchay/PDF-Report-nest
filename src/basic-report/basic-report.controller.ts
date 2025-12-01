import { Controller, Get, Param, Res } from '@nestjs/common';
import { BasicReportService } from './basic-report.service';
import { Response } from 'express';

@Controller('basic-report')
export class BasicReportController {
  constructor(
    private readonly basicReportService: BasicReportService) {}

  @Get()
  async getReport() {
    return await this.basicReportService.getBasicReport();
  }

  @Get('/pdf')
  async getPdfReport(@Res() response: Response) {
    const pdfDoc = await this.basicReportService.getPdfData();
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Hola Mundo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get('/employment-letter')
  async getEmploymentLetter(@Res() response: Response) {
    const pdfDoc = await this.basicReportService.getEmploymentLetterReportPdf();
    
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Carta de Empleo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get('/employment-letter/:employeeId')
  async getEmploymentLetterByEmployeeId(
    @Param('employeeId') employeedId: string,
    @Res() response: Response
  ) {
    const pdfDoc = await this.basicReportService.getEmploymentLetterById(+employeedId);

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Carta de Empleo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get('/:id')
  async getReportById(@Param('id') id: string) {
    console.log('ID recibido en el controlador:', id);
    return await this.basicReportService.getBasicReportById(id);
  }

}
