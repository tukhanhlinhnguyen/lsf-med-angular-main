import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfMarseilleComponent } from './lsf-marseille.component';

describe('LsfMarseilleComponent', () => {
  let component: LsfMarseilleComponent;
  let fixture: ComponentFixture<LsfMarseilleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfMarseilleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfMarseilleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
