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
    day1: [null, 6, 3, 1, 5, 2, 2, null, 4, 1],
    day2: [null, 13, 10, 8, 12, 9, 9, null, 11, 8],
    day3: [null, null, 17, 15, 19, null, 16, null, 18, 15],
    day4: [null, null, 24, null, 26, null, 23, 27, null, 22],
    day5: [29, null, null, null, null, null, 30, null, null, 29],
  };
  courseSchedulesA34 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 1, 5, 3, null, 4, 4, 1, 6, 3],
    day2: [null, 8, 12, 10, 7, 11, 11, 8, 13, 10],
    day3: [null, 15, 19, 17, 14, null, 18, null, 20, 17],
    day4: [null, null, 26, null, 21, null, 25, null, 27, null],
    day5: [null, null, null, null, 28, null, null, 29, null, null],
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
