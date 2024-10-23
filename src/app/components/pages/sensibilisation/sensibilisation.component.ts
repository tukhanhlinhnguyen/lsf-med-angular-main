import { Component } from '@angular/core';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-sensibilisation',
  templateUrl: './sensibilisation.component.html',
  styleUrl: './sensibilisation.component.scss'
})
export class SensibilisationComponent {
  constructor(public pdfService: PdfService){}

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }
}
