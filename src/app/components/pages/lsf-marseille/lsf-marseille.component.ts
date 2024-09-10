import { Component } from '@angular/core';

@Component({
  selector: 'app-lsf-marseille',
  templateUrl: './lsf-marseille.component.html',
  styleUrl: './lsf-marseille.component.scss'
})
export class LsfMarseilleComponent {
// Video Popup
isOpen = false;
openPopup(): void {
    this.isOpen = true;
}
closePopup(): void {
    this.isOpen = false;
}

// Tabs
currentTab = 'Session1';
switchTab(event: MouseEvent, tab: string) {
    event.preventDefault();
    this.currentTab = tab;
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
