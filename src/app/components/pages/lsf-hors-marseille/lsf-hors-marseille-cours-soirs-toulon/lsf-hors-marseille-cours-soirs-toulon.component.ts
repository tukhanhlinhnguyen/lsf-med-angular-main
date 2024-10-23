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
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin', 'Juillet'],
    day1: [null, 3, null, 5, null, 6, 6, 3, null, 5, 3],
    day2: [null, 10, 7, 12, 9, null, 13, null, null, 12, null],
    day3: [null, 17, 14, 19, 16, null, 20, null, 15, 19, null],
    day4: [null, null, 21, null, 23, 27, 27, 24, 22, 26, null],
    day5: [26, null, 28, null, 30, null, null, null, null, null, null],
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
