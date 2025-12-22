import { Injectable } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { PrismaService } from 'src/prismaservice/prismaservice.service';
import { getCountriesReport, getHelloWorldReport } from 'src/reports';

@Injectable()
export class CountrieService {
    
    constructor(
                private prisma: PrismaService,
        private readonly printer: PrinterService
    ) {}

    async getPdfData() {
        const docDefinition = getHelloWorldReport({
            name: 'Jairo Manchay'
        });

        const doc = this.printer.createPdf(docDefinition);
        return doc;
    }


    async getCountrieTable() {
        const countries = await this.prisma.countries.findMany({
            where: {
                local_name: {
                    not: null
                }
            }
        }); 

        const docDefinition = getCountriesReport({
            countries,
        });

        return this.printer.createPdf(docDefinition);
    }
    
    async getCountrieById(id: number) {
        console.log('id', id);
        const country = await this.prisma.countries.findUnique({
            where: { id }
        });

        console.log('country', country);

        const docDefinition = getCountriesReport({
            countries: country ? [country] : [],
        });

        return this.printer.createPdf(docDefinition);
    }
}
