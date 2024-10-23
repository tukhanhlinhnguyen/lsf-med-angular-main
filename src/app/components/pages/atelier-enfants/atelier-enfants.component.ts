import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-atelier-enfants',
  templateUrl: './atelier-enfants.component.html',
  styleUrl: './atelier-enfants.component.scss'
})
export class AtelierEnfantsComponent {
  constructor(public pdfService: PdfService){}
  ngOnInit(): void {
    window.scrollTo(0, 0);
  }
}
