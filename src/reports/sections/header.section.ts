import { Content } from "pdfmake/interfaces";
import { HeaderCommons } from "src/commons";
import { DateFormatter } from "src/helpers";

interface HeaderOptions {
    title?: string;
    subTitle?: string;
    showLogo?: boolean;
    showDate?: boolean;   
}

const headerDate: Content = {
    text: DateFormatter.getDDMMMMYYYY(new Date()),
    alignment: 'right',
    margin: [30, 30],
    noWrap: true
}



export const headerSection = (options: HeaderOptions): Content => {
    const { title, subTitle, showLogo = true, showDate = true} = options;

    const headerLogo = showLogo ? 
        HeaderCommons.getHeaderLogo('src/assets/tucan-code-logo.png') : '';
    const headerDateContent = showDate ? headerDate : '';

    const headerSubTitle: Content = subTitle ? {
        text: subTitle,
        alignment: 'center',
        margin: [0, 2, 0, 0],
        style: {
            bold: true,
            fontSize: 16
        }
    } : '';

    const headerTitle: Content = title ? {
        stack: [
            {
                text: title,
                alignment: 'center',
                margin: [0, 15, 0, 0],
                style: {
                    bold: true,
                    fontSize: 22
                }
            },
            headerSubTitle
        ]
    } : '';

    return {
        columns: [
            headerLogo,
            headerTitle,
            {width: '120', margin: [30, 30], text: headerDateContent}
        ],
    }
}