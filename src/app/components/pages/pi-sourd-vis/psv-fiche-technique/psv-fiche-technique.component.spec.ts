import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsvFicheTechniqueComponent } from './psv-fiche-technique.component';

describe('PsvFicheTechniqueComponent', () => {
  let component: PsvFicheTechniqueComponent;
  let fixture: ComponentFixture<PsvFicheTechniqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PsvFicheTechniqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PsvFicheTechniqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
