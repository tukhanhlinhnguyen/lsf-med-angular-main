import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsvProgrammeDetailleComponent } from './psv-programme-detaille.component';

describe('PsvProgrammeDetailleComponent', () => {
  let component: PsvProgrammeDetailleComponent;
  let fixture: ComponentFixture<PsvProgrammeDetailleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PsvProgrammeDetailleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PsvProgrammeDetailleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
