import { Component } from '@angular/core';

@Component({
  selector: 'app-lsf-marseille-session1',
  templateUrl: './lsf-marseille-session1.component.html',
  styleUrl: './lsf-marseille-session1.component.scss'
})
export class LsfMarseilleSession1Component {
  data : any =
    {
      months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'avr','Mai', 'Juin'],
      /* -------------------------------------------------------------------------- */
      /*                                     fev                                    */
      /* -------------------------------------------------------------------------- */
      dayfev: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]
      ,
      dayfullfev: ['S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V'],
      classfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 'A1.1', null, null, null, null, null, null, 'A1.2', null, null, null, null],
      classcssfev: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, null, null, 1, 1, 1, 1, 1],
      vacationfev: [null, null, null, null, null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                     mar                                    */
      /* -------------------------------------------------------------------------- */
      daymar: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
      dayfullmar: ['S', 'D', 'L', 'M', 'M', 'J', 'V',  // 1st week (March 1st starts on Saturday)
        'S', 'D', 'L', 'M', 'M', 'J', 'V',  // 2nd week
        'S', 'D', 'L', 'M', 'M', 'J', 'V',  // 3rd week
        'S', 'D', 'L', 'M', 'M', 'J', 'V',  // 4th week
        'S', 'D', 'L'],
      classmar: [null, null, 'A1.3', null, null, null, null, null, null, 'A2.4', null, null, null, null, null, null, 'A2.5', null, null, null, null, null, null, 'A2.6', null, null, null, null],
      classcssmar: [null, null, 1, 1, 1, 1, 1, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null, 2, 2, 2, 2, 2, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                     avr                                    */
      /* -------------------------------------------------------------------------- */
      dayavr: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfullavr: ['M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M'],
      classavr: [null, null, null, null, null, null, 'B1.7', null, null, null, null, null, null, 'B1.8', null, null, null, null, null, null, 'A1.9', null, null, null, null, null, null, 'B1.10'],
      classcssavr: [null, null, null, null, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3, 3, 3, null, null, 3, 3, 3],
      vacationavr: [null, null, null, null, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, null, null, null, null, null, null, null],
      /* -------------------------------------------------------------------------- */
      /*                                     may                                    */
      /* -------------------------------------------------------------------------- */
      daymay: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfullmay: [
        'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L'],
      classmay: [null, null, null, null, 'B1.11', null, null, null, null, null, null, null, null, null, null, null, null, null, 'B2.12', null, null, null, null, null, null, 'S', 'T', 'A', 'G', 'E'],
      classcssmay: [null, 3, null, null, 3, 3, 3, null, 3, null, null, null, null, null, null, null, null, null, 4, 4, 4,4, 4, null, null, 5, 5, 5, null, 5],
      vacationmay: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 1, 1],
      /* -------------------------------------------------------------------------- */
      /*                                    june                                    */
      /* -------------------------------------------------------------------------- */
      dayjun: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
      ,
      dayfulljun: [
        'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D' , 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L'],
      classjun: [null, 'B2.13', null, null, null, null, null, null, null, 'B2.14', null, null, null, null, null, 'B2.15', null, null, null, null, null, null, 'B2.16', null, null],
      classcssjun: [null, 4, 4, 4, 4, 4, null, null, null, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, 4, 4, 4, 4, 4, null, null, null],
      vacationjun: [1],
    }
  courseSchedulesA34 : any =
    {
      months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'avr','Mai', 'Juin'],
      day1: [null, 7, 5, 2, 6, 3, 3, null, 5, 2],
      day2: [null, 14, null, 9, 13, null, 10, null, 12, null],
      day3: [null, null, 18, 16, 20, null, 17, null, 19, 16],
      day4: [23, null, 25, null, 27, 24, 24, 28, 26, 23],
      day5: [30, null, null, null, null, null, 31, null, null, 30],
    };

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
}
