import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-urapeda-sud',
  templateUrl: './urapeda-sud.component.html',
  styleUrl: './urapeda-sud.component.scss'
})
export class UrapedaSudComponent {
  constructor(public pdfService: PdfService){}
  pdfSrc = "/assets/pdfs/calendier pour urapeda sud 2025-2026 officiel2.pdf";
}
