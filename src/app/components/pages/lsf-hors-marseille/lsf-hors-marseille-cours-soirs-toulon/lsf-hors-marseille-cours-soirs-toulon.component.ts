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
    day1: [null, 6,    3,    1,    5,    2,    null, 6,    4,    1],
    day2: [null, 13,   10,   8,    12,   9,    9,    13,   11,   8],
    day3: [15,   null, 17,   15,   19,   16,   16,   20,   18,   15],
    day4: [22,   null, 24,   null, 26,   23,   23,   null, 25,   22],
    day5: [29,   null, null, null, null, null, 30,   null, null, 29],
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
