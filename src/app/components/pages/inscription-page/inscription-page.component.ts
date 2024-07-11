import {Component, OnInit} from '@angular/core';
import {AbstractControl, AsyncValidatorFn, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators, ReactiveFormsModule} from '@angular/forms';
import {isEmpty, Observable} from 'rxjs';
import { NgClass, NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
interface Niveaux {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-inscription-page',
  standalone: true,
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, ReactiveFormsModule, NgClass, NgFor],
  templateUrl: './inscription-page.component.html',
  styleUrl: './inscription-page.component.scss'
})
export class InscriptionPageComponent {
  signUpForm: FormGroup = new FormGroup({});
  niveaux: number[] =[];
  

  serverErrorMessage: string = '';
  submitted = false;
  

  constructor(
      
      private formBuilder: FormBuilder
      
  ) {
    
  }

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      sexe: ['', Validators.required],
      firstName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      lastName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      email: ['', {validators: [Validators.required, Validators.email], updateOn: 'blur'}],
      birthdate: ['', [Validators.required], this.notBlank(), Validators.required,],
      profession: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      adresse: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      zip: ['', [Validators.required], this.notBlank(), Validators.required,],
      city: ['', [Validators.required], this.notBlank(), Validators.required,],
      sessionChoisie: [''],
      niveauIntensifMarseille: ['', Validators.required],
      niveauVacances: ['', Validators.required],
      lieuVacances: ['', Validators.required],
      niveauHebdomadaire: ['', Validators.required],
      lieuHebdomadaire: ['', Validators.required],
      niveauSoir: ['', Validators.required],
      lieuSoir: ['', Validators.required],
      financerName: [''],
      financerContact: [''],
      financerPhone: [''],
      financerEmail: [''],
      niveau: ['', Validators.required],
      formationSuivie: ['', Validators.required],
      connaissancesSujet: ['', Validators.required],
      formationPrecedente: ['', Validators.required],
      signesLSF: ['', Validators.required],
      attentes: ['', Validators.required],
      craintes: ['', Validators.required],
      connaissanceSourd: ['', Validators.required]
      
    });
      
  }
  niveauxx: Niveaux[] = [
    {value: '1', viewValue: '1'},
    {value: '2', viewValue: '1'},
    {value: '3', viewValue: '1'},
  ];
 
  

  

  private notBlank(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return /^\s*$/.test(control.value) ? {blank: true} : null;
    };
  }
  get sexe() {
    return this.signUpForm.get('sexe');
  }

  get firstName() {
    return this.signUpForm.get('firstName');
  }

  get lastName() {
    return this.signUpForm.get('lastName');
  }

  get email() {
    return this.signUpForm.get('email');
  }

  get date() {
    return this.signUpForm.get('birthdate');
  }
  get profession() {
    return this.signUpForm.get('profession');
  }

  get adresse() {
    return this.signUpForm.get('adresse');
  }
  get zip() {
    return this.signUpForm.get('zip');
  }

  get city() {
    return this.signUpForm.get('acity');
  }
  get niveau() {
    return this.signUpForm.get('niveau');
  }
  get formationSuivie() {
    return this.signUpForm.get('formationSuivie');
  }
  get connaissancesSujet() {
    return this.signUpForm.get('connaissancesSujet');
  }
  get formationPrecedente() {
    return this.signUpForm.get('formationPrecedente');
  }
  get signesLSF() {
    return this.signUpForm.get('signesLSF');
  }
  get attentes() {
    return this.signUpForm.get('attentes');
  }
  get craintes() {
    return this.signUpForm.get('craintes');
  }
  get connaissanceSourd() {
    return this.signUpForm.get('connaissanceSourd');
  }
  errorMessageClass(control: AbstractControl | null): string {
    if (!control) {
      return 'not-visible';
    }
    return (this.submitted && control.invalid) || (control.invalid && (control.dirty || control.touched)) ? '' : 'not-visible';
  }

  

  private isFormValid(): boolean {
    for (const control of Object.keys(this.signUpForm.controls)) {
      if (this.signUpForm.controls[control].errors) {
        return false;
      }
    }
    return true;
  }

  // constructor(private fb: FormBuilder) {
  //   this.inscriptionFormEtranger = this.fb.group({
  //     firstName: ['', Validators.required],
  //     lastName: ['', Validators.required],
  //     addresse: ['', Validators.required],
  //     birthDate: ['', Validators.required],
  //     zip: ['', Validators.required],
  //     job: ['', Validators.required],
  //     city: ['', Validators.required],
  //     mail: ['', [Validators.required, Validators.email]],
  //     tel: ['', Validators.required],
  //   });
  // }
  // errorMessageClass(control: AbstractControl) {
  //   return (this.submitted && control.invalid) || (control.invalid && (control.dirty || control.touched)) ? '' : 'not-visible';
  // }

  // onSubmit() {
  //   if (this.inscriptionFormEtranger.valid) {
  //     console.log(this.inscriptionFormEtranger.value);
  //   } else {
  //     console.log("Le formulaire n'est pas valide");
  //   }
  // }
  onSaveUser(){
    debugger;
    const obj = this.signUpForm.value;

  }

}



function errorMessageClass(control: any, arg1: number) {
  throw new Error('Function not implemented.');
}