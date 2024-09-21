import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeFormationB1Component } from './programme-formation-b1.component';

describe('ProgrammeFormationB1Component', () => {
  let component: ProgrammeFormationB1Component;
  let fixture: ComponentFixture<ProgrammeFormationB1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgrammeFormationB1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeFormationB1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
