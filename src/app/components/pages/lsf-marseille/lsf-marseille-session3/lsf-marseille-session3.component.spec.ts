import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfMarseilleSession3Component } from './lsf-marseille-session3.component';

describe('LsfMarseilleSession3Component', () => {
  let component: LsfMarseilleSession3Component;
  let fixture: ComponentFixture<LsfMarseilleSession3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfMarseilleSession3Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfMarseilleSession3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
