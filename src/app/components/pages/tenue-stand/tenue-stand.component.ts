import { Component } from '@angular/core';

@Component({
  selector: 'app-tenue-stand',
  standalone: true,
  imports: [],
  templateUrl: './tenue-stand.component.html',
  styleUrl: './tenue-stand.component.scss'
})
export class TenueStandComponent {
  ngOnInit(): void {
    window.scrollTo(0, 0);
  }
}
