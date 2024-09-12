import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfMarseilleSession1Component } from './lsf-marseille-session1.component';

describe('LsfMarseilleSession1Component', () => {
  let component: LsfMarseilleSession1Component;
  let fixture: ComponentFixture<LsfMarseilleSession1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfMarseilleSession1Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfMarseilleSession1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
