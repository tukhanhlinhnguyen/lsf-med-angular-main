import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenueStandComponent } from './tenue-stand.component';

describe('TenueStandComponent', () => {
  let component: TenueStandComponent;
  let fixture: ComponentFixture<TenueStandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenueStandComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TenueStandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
