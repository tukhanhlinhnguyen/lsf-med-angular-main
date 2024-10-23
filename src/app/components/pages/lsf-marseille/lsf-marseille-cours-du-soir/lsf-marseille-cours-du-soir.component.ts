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
    months: ['Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [5, 5, 2, 7, 4],
    day2: [null, 12, null, 14, 11],
    day3: [null, 19, null, 21, null],
    day4: [26, 26, 23, 28, null],
    day5: [null, null, 30, null, null],
  };
  courseSchedulesA34 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 7, 5, 2, 6, 3, 3, null, 5, 2],
    day2: [null, 14, null, 9, 13, null, 10, null, 12, null],
    day3: [null, null, 18, 16, 20, null, 17, null, 19, 16],
    day4: [23, null, 25, null, 27, 24, 24, 28, 26, 23],
    day5: [30, null, null, null, null, null, 31, null, null, 30],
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
