import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { InscriptionPageComponent } from './inscription-page.component';

describe('InscriptionPageComponent', () => {
  let component: InscriptionPageComponent;
  let fixture: ComponentFixture<InscriptionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionPageComponent, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InscriptionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create the form with default values', () => {
    expect(component.signUpForm).toBeTruthy();
    const formValues = component.signUpForm.value;
    expect(formValues.firstName).toBe('');
    expect(formValues.lastName).toBe('');
    expect(formValues.email).toBe('');
  });

  it('should mark the form as invalid when required fields are empty', () => {
    component.signUpForm.patchValue({
      firstName: '',
      lastName: '',
      email: ''
    });
    expect(component.signUpForm.valid).toBeFalse();
  });

  it('should validate email field correctly', () => {
    const emailControl = component.signUpForm.get('email');
    emailControl?.setValue('invalid-email');
    expect(emailControl?.valid).toBeFalse();

    emailControl?.setValue('valid@example.com');
    expect(emailControl?.valid).toBeTrue();
  });

  it('should mark the form as valid when all required fields are filled', () => {
    component.signUpForm.patchValue({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      birthdate: '1990-01-01',
      profession: 'Engineer',
      adresse: '123 Main St',
      zip: '12345',
      city: 'CityName',
      niveau: '1',
      formationSuivie: 'Cours Nice',
      connaissancesSujet: 'Basics',
      formationPrecedente: 'None',
      signesLSF: 'Yes',
      attentes: 'Learn',
      craintes: 'None',
      connaissanceSourd: 'Yes',
      formation: 'Cours Nice',
      niveauLSF: 'Beginner'
    });
    expect(component.signUpForm.valid).toBeTrue();
  });
});
