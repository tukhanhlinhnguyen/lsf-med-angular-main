import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-lsf-hors-marseille-cours-soirs-toulon',
  templateUrl: './lsf-hors-marseille-cours-soirs-toulon.component.html',
  styleUrl: './lsf-hors-marseille-cours-soirs-toulon.component.scss'
})
export class LsfHorsMarseilleCoursSoirsToulonComponent {
  constructor(public pdfService: PdfService){}

  courseSchedulesA12 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 7, 4, 2, null, 3, 3, 7, 5, 2],
    day2: [null, 14, null, 9, 6, 10, 10, 14, 12, 9],
    day3: [16, 21, 18, 16, 13, 17, 17, null, 19, 16],
    day4: [23, null, 25, null, 20, null, 24, 28, 26, 23],
    day5: [30, null, null, null, 27, null, 31, null, null, 30],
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
