import { Content } from "pdfmake/interfaces";

interface FooterOptions {
    currentPage: number;
    pageCount: number;
}


export const footerSection = (
    option: FooterOptions
): Content => {
    const { currentPage, pageCount } = option;

    return {
        text: `Page ${currentPage} of ${pageCount}`,
        alignment: 'right',
        bold: true,
        margin: [20, 20],
        fontSize: 10
    }
}