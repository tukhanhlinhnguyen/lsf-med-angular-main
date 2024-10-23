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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public pdfService: PdfService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if(params && params['tab']) this.currentTab = params['tab'];
    });
  }
  // Tabs
  switchTab(event: MouseEvent, tab: string) {
    this.currentTab = tab
  }

  // Accordion
  contentHeight: number = 0;
  openSectionIndex: number = -1;

  toggleSection(index: number): void {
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
}