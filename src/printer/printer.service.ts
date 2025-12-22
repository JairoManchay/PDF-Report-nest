import { Injectable } from '@nestjs/common';


//TODO: Esto será implementado después
import PdfPrinter from 'pdfmake';
import * as path from 'path';
import { BufferOptions, CustomTableLayout, TDocumentDefinitions } from 'pdfmake/interfaces';

const fontDescriptors = {
    Roboto: {
        normal: path.join(process.cwd(), 'fonts', 'Roboto-Regular.ttf'),
        bold: path.join(process.cwd(), 'fonts', 'Roboto-Medium.ttf'),
        italics: path.join(process.cwd(), 'fonts', 'Roboto-Italic.ttf'),
        bolditalics: path.join(process.cwd(), 'fonts', 'Roboto-MediumItalic.ttf')
    }
};


const customTableLayouts: Record<string, CustomTableLayout> = {
    customLayout01: {
        hLineWidth: function (i, node) {
        if (i === 0 || i === node.table.body.length) {
            return 0;
        }
        return (i === node.table.headerRows) ? 2 : 1;
        },
        vLineWidth: function (i) {
        return 0;
        },
        hLineColor: function (i) {
        return i === 1 ? 'black' : '#e9e9e9ff';
        },
        paddingLeft: function (i) {
        return i === 0 ? 0 : 8;
        },
        paddingRight: function (i, node) {
        return (i === node.table.widths!.length - 1) ? 0 : 8;
        }
    },
    customLayout02: {
        hLineWidth: function (i, node) {
            if (i === 0 || i === node.table.body.length) {
                return 1;
            }
            return (i === node.table.headerRows) ? 3 : 0.5;
        },
        vLineWidth: function (i, node) {
            if (i === 0 || i === node.table.widths!.length) {
                return 1;
            }
            return 0.5;
        },
        hLineColor: function (i) {
            return i === 1 ? '#2563eb' : '#cbd5e1';
        },
        vLineColor: function (i) {
            return '#e2e8f0';
        },
        paddingLeft: function (i) {
            return 12;
        },
        paddingRight: function (i) {
            return 12;
        },
        paddingTop: function (i) {
            return 8;
        },
        paddingBottom: function (i) {
            return 8;
        }
    }
}


@Injectable()
export class PrinterService {

    private printer = new PdfPrinter(fontDescriptors); 

    createPdf(
        docDefinition: TDocumentDefinitions,
        options: BufferOptions = {
            tableLayouts: customTableLayouts
        }
    ): PDFKit.PDFDocument {
        return this.printer.createPdfKitDocument(docDefinition, options);
    }


}
