import { TDocumentDefinitions } from "pdfmake/interfaces";
import { headerSection } from "../sections/header.section";
import { countries as Country } from "@prisma/client";
import { footerSection } from "../sections";

interface ReportOptions {
    title?: string;
    subTitle?: string;
    countries: Country[];
}


export const getCountriesReport = (
    options: ReportOptions
): TDocumentDefinitions => {

    const {title, subTitle, countries} = options;

    return {
        pageOrientation: 'landscape',
        pageMargins: [40, 110, 40, 60],
        header: headerSection({
            title: title || 'Countries Report',
            subTitle: subTitle || 'A list of countries around the world'
        }),
        footer: function(currentPage, pageCount) { return footerSection({ currentPage, pageCount }); },
        content: [
            {
                layout: 'customLayout02',
                table: {
                    headerRows: 1,
                    widths: [50, 50, 50, '*', 'auto', '*'],
                    body: [
                        ['ID', 'ISO2', 'ISO3', 'Name', 'Continent', 'Local Name'],
                        ...countries.map((country) => [
                            country.id.toString()!,
                            country.iso2!,
                            country.iso3!,
                            { text: country.name!, bold: true },
                            country.continent!,
                            country.local_name!
                        ]),
                    ]
                }
            },
            {
                text: `Totales`,
                style: {
                    fontSize: 14,
                    bold: true,
                    margin: [80, 20]
                }
            },
            {
                layout: 'noBorders',
                table: {
                    headerRows: 1,
                    widths: [50, 50, 50, '*', 'auto', '*'],
                    body: [
                        [
                            {
                                text: `Total de paises`,
                                colSpan: 3,
                                bold: true
                            },
                            {},
                            {},
                            {
                                text: countries.length.toString(),
                                bold: true
                            },
                            {},
                            {}
                        ]
                    ]
                }
            }
        ]
    }
}