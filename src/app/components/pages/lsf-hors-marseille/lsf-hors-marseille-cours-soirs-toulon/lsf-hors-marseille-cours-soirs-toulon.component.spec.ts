import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfHorsMarseilleCoursSoirsToulonComponent } from './lsf-hors-marseille-cours-soirs-toulon.component';

describe('LsfHorsMarseilleCoursSoirsToulonComponent', () => {
  let component: LsfHorsMarseilleCoursSoirsToulonComponent;
  let fixture: ComponentFixture<LsfHorsMarseilleCoursSoirsToulonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfHorsMarseilleCoursSoirsToulonComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfHorsMarseilleCoursSoirsToulonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
