import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeFormationA2Component } from './programme-formation-a2.component';

describe('ProgrammeFormationA2Component', () => {
  let component: ProgrammeFormationA2Component;
  let fixture: ComponentFixture<ProgrammeFormationA2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgrammeFormationA2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeFormationA2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
