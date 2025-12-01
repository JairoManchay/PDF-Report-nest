import { TDocumentDefinitions, StyleDictionary, Content } from 'pdfmake/interfaces';
import { DateFormatter } from 'src/helpers';
import { headerSection } from './sections/header.section';

const style: StyleDictionary = {
  header: {
    fontSize: 18,
    bold: true,
    alignment: 'center',
    margin: [0, 50, 0, 30],
  },
  body: {
    alignment: 'justify',
    margin: [0, 0, 0, 85],
  },
  signature: {
    fontSize: 14,
    bold: true,
    alignment: 'left',
  },
  footer: {
    fontSize: 10,
    italics: true,
    alignment: 'center',
    margin: [0, 30, 0, 0],
  }
};

interface ResportValues {
  employerName: string;
  employerPosition: string;
  employeeName: string;
  employeePosition: string;
  employeeStartDate: Date;
  employeeHours: number;
  employeeWorkSchedule: string;
  employerCompanyName: string;
}


export const getEmploymentLetterReportById = (values: ResportValues): TDocumentDefinitions => {
  const {
  employerName,
  employerPosition,
  employeeName,
  employeePosition,
  employeeStartDate,
  employeeHours,
  employeeWorkSchedule,
  employerCompanyName,
  } = values;

  const docDefinition: TDocumentDefinitions = {
    styles: style,
    pageMargins: [40, 60, 40, 60],
    header: headerSection({
      showDate: true,
      showLogo: true,
    }),
    content: [
      {
        text: 'CONSTANCIA DE EMPLEO',
        style: 'header',
      },
      {
        text: `Yo, ${employerName}, en mi calidad de ${employerPosition} de ${employerCompanyName}, por medio de la presente certifico que ${employeeName} ha sido empleado en nuestra empresa desde el ${DateFormatter.getDDMMMMYYYY(employeeStartDate)}. \n\n
        Durante su empleo, el Sr./Sra. ${employeeName} ha desempeñado el cargo de ${employeePosition}, demostrando responsabilidad, compromiso y habilidades profesionales en sus labores. \n\n
        La jornada laboral del Sr./ Sra. ${employeeName} es de ${employeeHours} horas semanales, con un horario de ${employeeWorkSchedule}, cumpliendo con las políticas y procedimientos establecidos por la empresa. \n\n
        Esta constancia se expide a solicitud del interesado para los fines que considere conveniente.\n\n`,
        style: 'body',
      },
      { text: `Atentamente, `, style: 'signature' },
      { text: `${employerName}`, style: 'signature' },
      { text: `${employerPosition}`, style: 'signature' },
      { text: `${employerCompanyName}`, style: 'signature' },
      { text: `${DateFormatter.getDDMMMMYYYY(new Date())}`, style: 'signature' },
    ],

    footer: {
        text: `Este documento es una constancia de empleo y no representa un compromiso laboral. `,
        style: 'footer',
    }
  };

  return docDefinition;
};
