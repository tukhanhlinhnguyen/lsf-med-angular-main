import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  constructor() { }

  public downloadPDF(pdfName:string) {
    const link = document.createElement('a');
    link.href = `assets/pdfs/${pdfName}`; // Remplacez par le nom de votre fichier PDF
    link.download = pdfName; // Nom du fichier à télécharger
    link.click();
  }
}
