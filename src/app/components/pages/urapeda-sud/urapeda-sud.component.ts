import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-urapeda-sud',
  templateUrl: './urapeda-sud.component.html',
  styleUrl: './urapeda-sud.component.scss'
})
export class UrapedaSudComponent {
  constructor(public pdfService: PdfService){}
  pdfSrc = "/assets/pdfs/planning URAPEDA SUD 2024 2025.pdf";
}
