import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-psv-fiche-technique',
  templateUrl: './psv-fiche-technique.component.html',
  styleUrl: './psv-fiche-technique.component.scss'
})
export class PsvFicheTechniqueComponent {
  constructor(public pdfService: PdfService){}
}
