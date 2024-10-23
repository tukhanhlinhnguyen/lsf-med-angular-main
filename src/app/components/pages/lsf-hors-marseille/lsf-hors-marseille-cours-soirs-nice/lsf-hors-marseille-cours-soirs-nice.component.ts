import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-lsf-hors-marseille-cours-soirs-nice',
  templateUrl: './lsf-hors-marseille-cours-soirs-nice.component.html',
  styleUrl: './lsf-hors-marseille-cours-soirs-nice.component.scss'
})
export class LsfHorsMarseilleCoursSoirsNiceComponent {
  constructor(public pdfService: PdfService){}

  courseSchedulesA12 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 7, 4, 2, 6, 3, 3, null, 5, 2],
    day2: [null, 14, null, 9, 13, null, 10, null, 12, null],
    day3: [null, null, 18, 16, 20, null, 17, null, 19, 16],
    day4: [23, null, 25, null, 27, 24, 24, null, 26, 23],
    day5: [30, null, null, null, null, null, 31, 28, null, 30],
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
