import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsvProgrammeResumeComponent } from './psv-programme-resume.component';

describe('PsvProgrammeResumeComponent', () => {
  let component: PsvProgrammeResumeComponent;
  let fixture: ComponentFixture<PsvProgrammeResumeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PsvProgrammeResumeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PsvProgrammeResumeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
