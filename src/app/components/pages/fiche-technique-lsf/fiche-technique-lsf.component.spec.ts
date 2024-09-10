import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FicheTechniqueLsfComponent } from './fiche-technique-lsf.component';

describe('FicheTechniqueLsfComponent', () => {
  let component: FicheTechniqueLsfComponent;
  let fixture: ComponentFixture<FicheTechniqueLsfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicheTechniqueLsfComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FicheTechniqueLsfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
