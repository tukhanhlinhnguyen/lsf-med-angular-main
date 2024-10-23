import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtelierEnfantsComponent } from './atelier-enfants.component';

describe('AtelierEnfantsComponent', () => {
  let component: AtelierEnfantsComponent;
  let fixture: ComponentFixture<AtelierEnfantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtelierEnfantsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AtelierEnfantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
