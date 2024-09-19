import { Component } from '@angular/core';
import { ActivatedRoute, Router, Params } from '@angular/router';

@Component({
  selector: 'app-lsf-marseille',
  templateUrl: './lsf-marseille.component.html',
  styleUrl: './lsf-marseille.component.scss'
})
export class LsfMarseilleComponent {
    currentTab = 'session1';

    constructor(
      private route: ActivatedRoute,
      private router: Router
    ) { }
  
    ngOnInit(): void {
      this.route.queryParams.subscribe(params => {
        if(params && params['tab']) this.currentTab = params['tab'];
      });
    }
    // Tabs
    switchTab(event: MouseEvent, tab: string) {
        const queryParams: Params = { tab: tab };
        event.preventDefault();
        this.router.navigate(
          [], 
          {
            relativeTo: this.route,
            queryParams, 
            queryParamsHandling: 'merge', // remove to replace all query params by provided
          }
        );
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
