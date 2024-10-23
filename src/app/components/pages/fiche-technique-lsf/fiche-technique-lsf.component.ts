import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-fiche-technique-lsf',
  standalone: true,
  imports: [],
  templateUrl: './fiche-technique-lsf.component.html',
  styleUrl: './fiche-technique-lsf.component.scss'
})
export class FicheTechniqueLsfComponent {
  constructor(public pdfService: PdfService){}
}
