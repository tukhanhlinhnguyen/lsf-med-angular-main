import { Component } from '@angular/core';

@Component({
  selector: 'app-lsf-marseille-session2',
  templateUrl: './lsf-marseille-session2.component.html',
  styleUrl: './lsf-marseille-session2.component.scss'
})
export class LsfMarseilleSession2Component {
  data : any =
  {
    /* -------------------------------------------------------------------------- */
    /*                                     sep                                    */
    /* -------------------------------------------------------------------------- */
    daysep: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    ,
    dayfullsep: ['D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L'],
    classsep: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'A1.1', null, null, null, null, null, null, 'A1.2', null, null, null, null, null, null, 'A1.3'],
    classcsssep: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, null, null, 1, 1, 1, 1, 1, 1, null, 1],
    vacationsep: [1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    /* -------------------------------------------------------------------------- */
    /*                                     oct                                    */
    /* -------------------------------------------------------------------------- */
    dayoct: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
    dayfulloct: ['M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J'],
    classoct: [null, null, null, null, null, null, 'A2.4', null, null, null, null, null, null, 'A2.5', null, null, null, null, null, null, 'A2.6', null, null, null, null],
    classcssoct: [1, 1, 1, 1, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2],
    vacationoct: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    /* -------------------------------------------------------------------------- */
    /*                                     nov                                    */
    /* -------------------------------------------------------------------------- */
    daynov: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    ,
    dayfullnov: ['V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S'],
    classnov: [null, null, null, 'B1.7', null, null, null, null, null, null, null, 'B1.8', null, null, null, null, null, 'B1.9', null, null, null, null, null, null, 'B1.10'],
    classcssnov: [null, null, null, 3, 3, 3, 3, 3, null, null, null, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3],
    vacationnov: [1, 1, 1],
    /* -------------------------------------------------------------------------- */
    /*                                     dec                                    */
    /* -------------------------------------------------------------------------- */
    daydec: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
    ,
    dayfulldec: [
      'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M'],
    classdec: [null, 'B1.11', null, null, null, null, null, null, 'S', 'T', 'A', 'G', 'E'],
    classcssdec: [null, 3, 3, 3, 3, 3, null, null, 5, 5, 5, 5, 5],
    vacationdec: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    /* -------------------------------------------------------------------------- */
    /*                                     jan                                    */
    /* -------------------------------------------------------------------------- */
    dayjan: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
    ,
    dayfulljan: [
      'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'],
    classjan: [null,null,null,null,null, 'B2.12', null, null, null, null, null, null, 'B2.13', null, null, null, null, null, null, 'B2.14', null, null, null, null, null, null, 'B2.15', null, null],
    classcssjan: [null, null, null, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, null],
    vacationjan: [1, 1, 1, 1, 1],
     /* -------------------------------------------------------------------------- */
    /*                                     fev                                    */
    /* -------------------------------------------------------------------------- */
    dayfev  : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]
    ,
    dayfullfev  : [
    'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'],
    classfev  : [null,null, 'B2.16'],
    classcssfev  : [null, null, 4, 4, 4, 4, 4],
    vacationfev  : [null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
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
  downloadPDF() {
    const link = document.createElement('a');
    link.href = 'assets/pdfs/planning SESSION POULAIN 2024_2025 officiel.pdf'; // Remplacez par le nom de votre fichier PDF
    link.download = 'planning SESSION POULAIN 2024_2025 officiel.pdf'; // Nom du fichier à télécharger
    link.click();
  }
}
