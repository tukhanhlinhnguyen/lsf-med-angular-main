import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfMarseilleSession2Component } from './lsf-marseille-session1.component';

describe('LsfMarseilleSession2Component', () => {
  let component: LsfMarseilleSession2Component;
  let fixture: ComponentFixture<LsfMarseilleSession2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfMarseilleSession2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfMarseilleSession2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
