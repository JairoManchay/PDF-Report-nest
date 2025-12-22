import { Controller, Get, Param, Res } from '@nestjs/common';
import { CountrieService } from './countrie.service';
import { Response } from 'express';

@Controller('countrie')
export class CountrieController {
  constructor(
    private readonly countrieService: CountrieService
  ) {}


  @Get()
  async getCountries(@Res() response: Response) {
    const pdfDoc = await this.countrieService.getCountrieTable();

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get(':id')
  async getCountryById(@Res() response: Response, @Param('id') id: string) {
    const pdfDoc = await this.countrieService.getCountrieById(Number(id)); 
    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.pipe(response);
    pdfDoc.end();
  }
}
