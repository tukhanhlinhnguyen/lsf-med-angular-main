import { Component } from '@angular/core';

@Component({
  selector: 'app-lsf-marseille-cours-du-soir',
  templateUrl: './lsf-marseille-cours-du-soir.component.html',
  styleUrl: './lsf-marseille-cours-du-soir.component.scss'
})
export class LsfMarseilleCoursDuSoirComponent {
  courseSchedulesA12 : any =
  {
    months: ['Septembre', 'Octobre', 'Novembre', 'Décembre', 'Janvier', 'Février', 'Mars', 'Avril','Mai', 'Juin'],
    day1: [null, 2, 6, 4, null, 5, 5, 2, 7, 4],
    day2: [null, 9, 13, 11, 8, null, 12, null, 14, 11],
    day3: [null, 16, 20, 18, 15, null, 19, null, 21, null],
    day4: [null, null, 27, null, 22, 26, 26, 23, 28, null],
    day5: [25, null, null, null, 29, null, null, 30, null, null],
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
        return 'light-blue'
      default:
        return ''
    }
  }
  downloadPDF() {
    const link = document.createElement('a');
    link.href = 'assets/pdfs/cours soirs Marseille 2024 2025.pdf'; // Remplacez par le nom de votre fichier PDF
    link.download = 'cours soirs Marseille 2024 2025.pdf'; // Nom du fichier à télécharger
    link.click();
  }
}
