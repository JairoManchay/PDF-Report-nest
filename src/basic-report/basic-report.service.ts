import { Injectable, NotFoundException } from '@nestjs/common';
import { PrinterService } from 'src/printer/printer.service';
import { PrismaService } from 'src/prismaservice/prismaservice.service';
import { getEmploymentLetterReportById, getHelloWorldReport } from '../reports/index';
import { getEmploymentLetterReport } from '../reports/employment-letter.report';


@Injectable()
export class BasicReportService {
    constructor(
        private prisma: PrismaService,
        private readonly printer: PrinterService
    ) {}

    async getBasicReport() {
        try{
            console.log('Generating basic report...');
            return await this.prisma.employees.findMany();
        } catch (error) {
            console.error('Error generating basic report:', error);
            throw error;
        }
    }

    async getBasicReportById(id: string) {
        try{
            return await this.prisma.employees.findUnique({
                where: { id: Number(id) }
            });
        }catch(error){
            console.log('[Error BasicReportService] - ', error);
            throw error;
        }
    }

    async getPdfData() {
        const docDefinition = getHelloWorldReport({
            name: 'Jairo Manchay'
        });

        const doc = this.printer.createPdf(docDefinition);
        return doc;
    }

    async getEmploymentLetterReportPdf() {
        const docDefinition = getEmploymentLetterReport();

        const doc = this.printer.createPdf(docDefinition);
        return doc;
    }

    async getEmploymentLetterById(employeeId: number) {
        try{
            const employee = await this.prisma.employees.findUnique({
                where: { id: Number(employeeId) }
            });
            console.log('Employee data:', employee);

            if(!employee) throw new NotFoundException(`Employee not found with Id: ${employeeId}`);

            const docDefinition = getEmploymentLetterReportById({
                employerName: 'Jairo Manchay',
                employerPosition: 'Gerente de Recursos',
                employeeName: `${employee.name}`,
                employeePosition: employee.position,
                employeeStartDate: employee.start_date,
                employeeHours: employee.hours_per_day,
                employeeWorkSchedule: employee.work_schedule,
                employerCompanyName: 'Moventi',
            });
            const doc = this.printer.createPdf(docDefinition);
            return doc;
        }catch(error){
            console.log('[Error BasicReportService - getEmploymentLetterById] - ', error);
            throw error;
        }
    }

}