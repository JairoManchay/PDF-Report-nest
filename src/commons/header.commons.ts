import { Content } from "pdfmake/interfaces";

export class HeaderCommons {
    static getHeaderLogo(url: string): Content {
        return {
            image: url,
            width: 100,
            height: 100,
            alignment: 'center',
            margin: [0, 0, 0, 20],
        };
    }
} 
// export const logo: Content = {
//     image: 'src/assets/tucan-code-logo.png',
//     width: 100,
//     height: 100,
//     alignment: 'center',
//     margin: [0, 0, 0, 20],
// }