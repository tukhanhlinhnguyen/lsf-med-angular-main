import { Component } from '@angular/core';

@Component({
  selector: 'app-lsf-hors-marseille-cours-soirs-toulon',
  templateUrl: './lsf-hors-marseille-cours-soirs-toulon.component.html',
  styleUrl: './lsf-hors-marseille-cours-soirs-toulon.component.scss'
})
export class LsfHorsMarseilleCoursSoirsToulonComponent {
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
        return 'light-blue'
      default:
        return ''
    }
  }
  downloadPDF() {
    const link = document.createElement('a');
    link.href = 'assets/pdfs/cours soirs TOULON 2024 2025.pdf'; // Remplacez par le nom de votre fichier PDF
    link.download = 'cours soirs TOULON 2024 2025.pdf'; // Nom du fichier à télécharger
    link.click();
  }
}
