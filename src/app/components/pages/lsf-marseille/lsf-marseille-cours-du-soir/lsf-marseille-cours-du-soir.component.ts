import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-lsf-marseille-cours-du-soir',
  templateUrl: './lsf-marseille-cours-du-soir.component.html',
  styleUrl: './lsf-marseille-cours-du-soir.component.scss'
})
export class LsfMarseilleCoursDuSoirComponent {
  constructor(public pdfService: PdfService){}

  courseSchedulesA12 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 7, 4, 2, null, 3, null, null, null, 2],
    day2: [null, 14, null, 9, 6, 10, 10, 7, 12, 9],
    day3: [null, null, 18, 16, 13, 17, 17, 14, 19, 16],
    day4: [23, null, 25, null, 20, null, 24, null, 26, 23],
    day5: [30, null, null, null, 27, null, 31, null, null, null],
  };
  courseSchedulesA34 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 5,    2,  null, 4,    1,    null, null, null, null],
    day2: [null, 12,   9,  7,    11,   8,    8,    5,    10,   7],
    day3: [null, null, 16, 14,   18,   15,   15,   12,   null, 14],
    day4: [21,   null, 23, null, 25,   null, 22,   null, 24,   21],
    day5: [28,   null, 30, null, null, null, null, null, 31,   28],
  };
  getCssClass(value:number) {
    switch (value) {
      case null:
        return 'col-1 light-blue'
      default:
        return 'col-1'
    }
  }
}
