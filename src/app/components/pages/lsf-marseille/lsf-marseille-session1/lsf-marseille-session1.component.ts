import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-lsf-marseille-session1',
  templateUrl: './lsf-marseille-session1.component.html',
  styleUrl: './lsf-marseille-session1.component.scss'
})
export class LsfMarseilleSession1Component {
  constructor(public pdfService: PdfService){}

  data : any =
    {
      months: ['Juillet'],
      /* -------------------------------------------------------------------------- */
      /*                                    jul                                    */
      /* -------------------------------------------------------------------------- */
      dayjul: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]
      ,
      dayfulljul: [
        'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D'],
      classjul: [null, null, null, null, "A1.1", null, null, null, null, null, null, "A1.2", null, "Fête nationale", null, null, null, null, "A1.3", null, null, null, null, null, null, null, null, null, null, null, null],
      classcssjul: [null, null, 5, 5, 1, 1, 1, 1, 1, 5, 5, 1, 1, 5, 1, 1, 5, 5, 1, 1, 1, 1, 1, 5, 5, null, null, null, null],
      vacationjul: [null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    }

  getCssClass(value:number) {
    switch (value) {
      case 1:
        return 'light-blue'
      case 2:
        return 'dark-blue'
      case 3:
        return 'darker-blue'
      case 4:
        return 'darkest-blue'
      case 5:
        return 'beige'
      default:
        return ''
    }
  }

  getColSpan(value:number) {
    switch (value) {
      case 1:
        return 1
      default:
        return 2
    }
  }
}