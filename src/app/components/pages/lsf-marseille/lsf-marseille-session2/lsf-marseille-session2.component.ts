import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-lsf-marseille-session2',
  templateUrl: './lsf-marseille-session2.component.html',
  styleUrl: './lsf-marseille-session2.component.scss'
})
export class LsfMarseilleSession2Component {
  constructor(public pdfService: PdfService){}

  data : any =
    {
      months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
      /* -------------------------------------------------------------------------- */
      /*                                     sep                                    */
      /* -------------------------------------------------------------------------- */
      daysep: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfullsep: ['L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M'],
      classsep: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "A1.1", null, null, null, null, null, null, "A1.2", null],
      classcsssep: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, null, null, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                     oct                                    */
      /* -------------------------------------------------------------------------- */
      dayoct: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
      dayfulloct: ['M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'],
      classoct: [null, null, null, null, null, "A1.3", null, null, null, null, null, null, "A2.4", null, null, null, null, null, null, "A2.5", null, null, null, null, null, null, null, null, null, null, null],
      classcssoct: [1, 1, 1, null, null, 1, 1, 1, 1, 1, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null, null, null, null, null, null],
      vacationoct: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                     nov                                    */
      /* -------------------------------------------------------------------------- */
      daynov: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfullnov: ['S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D'],
      classnov: [null, null, "A2.6", null, null, null, null, null, null, null, null, null, null, null, null, null, "B1.7", null, null, null, null, null, null, "B1.8", null, null, null, null, null, null],
      classcssnov: [null, null, 2, 2, 2, 2, 2, null, null, null, null, null, null, null, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null],
      vacationnov: [1, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                     dec                                    */
      /* -------------------------------------------------------------------------- */
      daydec: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
      ,
      dayfulldec: [
        'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M'],
      classdec: ["B1.9", null, null, null, null, null, null, "B1.10", null, null, null, null, null, null, "B1.11", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      classcssdec: [3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, null, null, null, null, null, null, null, null, null, null],
      vacationdec: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                    jan                                    */
      /* -------------------------------------------------------------------------- */
      dayjan: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
      ,
      dayfulljan: [
        'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S'],
      classjan: [null, null, null, null, 'S', 'T', 'A', 'G', 'E', null, null, 'B2.12', null, null, null, null, null, null, 'B2.13', null, null, null, null, null, null, 'B2.14', null, null, null, null, null],
      classcssjan: [null, null, null, null, 5, 5, 5, 5, 5, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null],
      vacationjan: [1, 1, 1, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                    fev                                    */
      /* -------------------------------------------------------------------------- */
      dayfev: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]
      ,
      dayfullfev: [
        'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S'],
      classfev: [null, 'B2.15', null, null, null, null, null, null, 'B2.16', null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      classcssfev: [null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      vacationfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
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
