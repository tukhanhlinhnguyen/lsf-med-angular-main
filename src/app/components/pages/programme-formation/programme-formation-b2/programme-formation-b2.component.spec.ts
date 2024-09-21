import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeFormationB2Component } from './programme-formation-b2.component';

describe('ProgrammeFormationB2Component', () => {
  let component: ProgrammeFormationB2Component;
  let fixture: ComponentFixture<ProgrammeFormationB2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgrammeFormationB2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeFormationB2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
