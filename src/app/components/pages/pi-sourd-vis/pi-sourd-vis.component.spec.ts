import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PiSourdVisComponent } from './pi-sourd-vis.component';

describe('PiSourdVisComponent', () => {
  let component: PiSourdVisComponent;
  let fixture: ComponentFixture<PiSourdVisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PiSourdVisComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PiSourdVisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
