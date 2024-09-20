import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfHorsMarseilleCoursSoirsNiceComponent } from './lsf-hors-marseille-cours-soirs-nice.component';

describe('LsfHorsMarseilleCoursSoirsNiceComponent', () => {
  let component: LsfHorsMarseilleCoursSoirsNiceComponent;
  let fixture: ComponentFixture<LsfHorsMarseilleCoursSoirsNiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfHorsMarseilleCoursSoirsNiceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfHorsMarseilleCoursSoirsNiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
