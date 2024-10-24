
import {Component, Inject, Injectable, OnInit} from '@angular/core';
import {AbstractControl, AsyncValidatorFn, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators, ReactiveFormsModule, FormsModule} from '@angular/forms';
import {isEmpty, Observable} from 'rxjs';
import { NgClass, NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
@Component({
  selector: 'app-inscription-page-vis',
  templateUrl: './inscription-page-vis.component.html',
  styleUrl: './inscription-page-vis.component.scss'
})
export class InscriptionPageVisComponent {
  signUpForm: FormGroup = new FormGroup({});
  serverErrorMessage: string = '';
  submitted = false;
  maxQuestionLength = 200;
  loading : boolean = false;

  constructor(
      
      private formBuilder: FormBuilder,
      @Inject(HttpClient) private http: HttpClient,
      private _snackBar : MatSnackBar
  ) {
    
  }

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      sexe: ['', Validators.required],
      firstName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      lastName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      email: ['', {validators: [Validators.required, Validators.email], updateOn: 'blur'}],
      birthdate: ['', [Validators.required], this.notBlankAsync(), Validators.required,],
      profession: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      adresse: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z0-9 ]*$')]],
      zip: ['', [Validators.required], this.notBlankAsync(), Validators.required,],
      city: ['', [Validators.required], this.notBlankAsync(), Validators.required,],
      financerName: [''],
      financerContact: [''],
      financerPhone: [''],
      financerEmail: [''],
      niveau: ['', Validators.required]
    });
  }

  private notBlank(): ValidatorFn {
     return (control: AbstractControl): ValidationErrors | null => {
       return /^\s*$/.test(control.value) ? {blank: true} : null;
     };
  }

  notBlankAsync(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
      return new Promise(resolve => {
        setTimeout(() => {
          const isBlank = control.value == null || String(control.value).trim().length === 0;
          resolve(isBlank ? { 'notBlank': true } : null);
        }, 1000);
      });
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
  

  onSaveUser() {
    const obj = this.signUpForm.value; // Récupérer les valeurs du formulaire
    const pdfApiUrl = `${environment.apiLink}inscription/vis`; // Lien de l'API pour générer le PDF
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${environment.authToken}`
    });
    this.loading = true;
    this.http.post(pdfApiUrl, obj,  { headers: headers, responseType: 'text' }).subscribe({
      next: (response) => {
        console.log('response:', response)
        // Afficher un message de succès avec style
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
          successMessage.style.display = 'block'; // Afficher le message
        }
  
        // Rediriger vers la page d'accueil après 3 secondes
        setTimeout(() => {
          this._snackBar.open(`Merci ! Votre inscription a été enregistrée avec succès.  Vous serez automatiquement redirigé vers la page d'accueil.`,'OK',{
            duration: 7000,
            horizontalPosition : 'center',
            verticalPosition : 'top',
            panelClass: ['blue-snackbar']
          });
          window.location.href = '/'; // Remplacez '/' par l'URL de votre page d'accueil
        }, 7000); // 3000 millisecondes = 3 secondes
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur lors de la génération du PDF', error);
        this._snackBar.open(`Une erreur est survenue. Veuillez réessayer ultérieurement.`,'OK',{
          duration: 7000,
          horizontalPosition : 'center',
          verticalPosition : 'top',
          panelClass: ['red-snackbar']
        });
      }
    });
  }
  
  

  
  

}