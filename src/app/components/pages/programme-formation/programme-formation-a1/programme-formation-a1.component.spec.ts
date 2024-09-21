import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeFormationA1Component } from './programme-formation-a1.component';

describe('ProgrammeFormationA1Component', () => {
  let component: ProgrammeFormationA1Component;
  let fixture: ComponentFixture<ProgrammeFormationA1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgrammeFormationA1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeFormationA1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
