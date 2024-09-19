import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfMarseilleCoursDuSoirComponent } from './lsf-marseille-cours-du-soir.component';

describe('LsfMarseilleCoursDuSoirComponent', () => {
  let component: LsfMarseilleCoursDuSoirComponent;
  let fixture: ComponentFixture<LsfMarseilleCoursDuSoirComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfMarseilleCoursDuSoirComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfMarseilleCoursDuSoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
