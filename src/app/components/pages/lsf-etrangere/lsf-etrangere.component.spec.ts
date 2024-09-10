import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsfEtrangereComponent } from './lsf-etrangere.component';

describe('LsfEtrangereComponent', () => {
  let component: LsfEtrangereComponent;
  let fixture: ComponentFixture<LsfEtrangereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsfEtrangereComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LsfEtrangereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
