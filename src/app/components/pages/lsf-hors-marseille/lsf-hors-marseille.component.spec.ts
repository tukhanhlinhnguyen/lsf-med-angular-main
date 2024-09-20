import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfHorsMarseilleComponent } from './lsf-hors-marseille.component';

describe('LsfHorsMarseilleComponent', () => {
  let component: LsfHorsMarseilleComponent;
  let fixture: ComponentFixture<LsfHorsMarseilleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfHorsMarseilleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfHorsMarseilleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
