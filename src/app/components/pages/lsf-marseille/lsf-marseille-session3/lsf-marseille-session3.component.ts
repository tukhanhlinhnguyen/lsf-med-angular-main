import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-lsf-marseille-session3',
  templateUrl: './lsf-marseille-session3.component.html',
  styleUrl: './lsf-marseille-session3.component.scss'
})
export class LsfMarseilleSession3Component {
  constructor(public pdfService: PdfService){}

  data : any =
    {
      months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
      /* -------------------------------------------------------------------------- */
      /*                                     fev                                    */
      /* -------------------------------------------------------------------------- */
      dayfev: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]
      ,
      dayfullfev: ['L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D'],
      classfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, "A1.1", null, null, null, null, null, null, "A1.2", null, null, null, null, null,],
      classcssfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, null, null, 1, 1, 1, 1, 1, null],
      vacationfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                     mar                                    */
      /* -------------------------------------------------------------------------- */
      daymar: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
      dayfullmar: ['L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M'],
      classmar: ["A1.3", null, null, null, null, null, null, "A2.4", null, null, null, null, null, null, "A2.5", null, null, null, null, null, null, "A2.6", null, null, null, null, null, null, "Lundi de Pâques", null],
      classcssmar: [1, 1, 1, 1, 1, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null],
      vacationmar: [1, 1, 1, 1, 1, 1, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                     avr                                    */
      /* -------------------------------------------------------------------------- */
      dayavr: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfullavr: ['J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'],
      classavr: [null, null, null, null, "B1.7", null, null, null, null, null, null, "B1.8", null, null, null, null, null, null, "B1.9", null, null, null, null, null, null, "B1.10", null, null, null],
      classcssavr: [null, null, null, null, 2, 2, 2, 2, 2, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3],
      vacationavr: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                     may                                    */
      /* -------------------------------------------------------------------------- */
      daymay: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
      ,
      dayfullmay: [
        'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L'],
      classmay: ["Fête du travail", null, null, null, null, "Jeudi de l'Ascension", null, "Victoire des Alliés 1945", null, "B1.11", null, null, null, null, null, null, "Lundi de Pentecôte", null, null, null, null, null, null, 'S', 'T', 'A', 'G', 'E', null, null, "B2.12"],
      classcssmay: [null, null, null, null, null, null, null, null, null, 3, 3, 3, 3, 3, null, null, null, null, null, null, null, null, null, 5, 5, 5, 5, 5, null, null, 4],
      vacationmay: [1, 1, null, null, null, null, 1, 1, null, null, null, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                    jun                                    */
      /* -------------------------------------------------------------------------- */
      dayjun: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfulljun: [
        'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M'],
      classjun: [null, null, null, null, null, null, "B2.13", null, null, null, null, null, null, "B2.14", null, null, null, null, null, null, "B2.15", null, null, null, null, null, null, "B2.16", null],
      classcssjun: [4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4],
      /* -------------------------------------------------------------------------- */
      /*                                    jul                                    */
      /* -------------------------------------------------------------------------- */
      dayjul: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
      ,
      dayfulljul: [
        'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S'],
      classjul: [null, null, null, null, null, null, null, null, null, null, null, null, null, "Fête Nationale", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      classcssjul: [4, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      vacationjul: [null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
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
