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
    text: `${DateFormatter.getDDMMMMYYYY(new Date())}`,
    alignment: 'right',
    margin: [20, 20],
}


export const headerSection = (options: HeaderOptions): Content => {
    const { title, subTitle, showLogo = true, showDate = true} = options;

    const headerLogo = showLogo ? HeaderCommons.getHeaderLogo('src/assets/tucan-code-logo.png') : '';
    const headerDateContent = showDate ? headerDate : '';

    return {
        columns: [
            headerLogo,
            headerDateContent
        ]
    }
}