import { Component } from '@angular/core';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { PdfService } from 'src/app/services/pdf.service';


@Component({
  selector: 'app-programme-formation',
  templateUrl: './programme-formation.component.html',
  styleUrl: './programme-formation.component.scss'
})
export class ProgrammeFormationComponent {
  currentTab = 'cycleA1';
  pdfName: string = ''; // Variable to store the current PDF name
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public pdfService: PdfService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if(params && params['tab']) this.currentTab = params['tab'];
      this.updatePdfName(this.currentTab); // Update PDF name on initialization
    });
  }
  // Tabs
  switchTab(event: MouseEvent, tab: string) {
    this.currentTab = tab
    this.updatePdfName(this.currentTab); // Update PDF name on initialization
  }

  // Accordion
  contentHeight: number = 0;
  openSectionIndex: number = -1;

  toggleSection(index: number): void {
    console.log(`Toggling section at index: ${index}`);
    if (this.openSectionIndex === index) {
        this.openSectionIndex = -1;
    } else {
        this.openSectionIndex = index;
        this.calculateContentHeight();
    }
  }

  isSectionOpen(index: number): boolean {
    return this.openSectionIndex === index;
  }

  calculateContentHeight(): void {
    const contentElement = document.querySelector('.accordion-content');
    if (contentElement) {
        this.contentHeight = contentElement.scrollHeight;
    }
  }

  // Function to update the PDF name based on the tab
  updatePdfName(tab: string): void {
    const pdfFiles: { [key: string]: string } = {
      cycleA1: 'Programme de formation A1.pdf',
      cycleA2: 'Programme de formation A2 version 2.pdf',
      cycleB1: 'Programme de formation B1 version 2.pdf',
      cycleB2: 'Programme de formation B1 version 2.pdf'
    };
    this.pdfName = pdfFiles[tab] || ''; // Set the PDF name based on the tab
    console.log(`PDF name updated to: ${this.pdfName}`); // Log the updated PDF name
  }
}