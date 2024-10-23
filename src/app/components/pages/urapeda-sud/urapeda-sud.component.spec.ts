import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrapedaSudComponent } from './urapeda-sud.component';

describe('UrapedaSudComponent', () => {
  let component: UrapedaSudComponent;
  let fixture: ComponentFixture<UrapedaSudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UrapedaSudComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UrapedaSudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
