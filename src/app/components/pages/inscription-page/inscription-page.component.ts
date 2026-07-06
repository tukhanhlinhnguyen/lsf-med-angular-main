import {Component, Inject, Injectable, OnInit} from '@angular/core';
import {AbstractControl, AsyncValidatorFn, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators, ReactiveFormsModule} from '@angular/forms';
import {isEmpty, Observable} from 'rxjs';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PdfService } from 'src/app/services/pdf.service';


interface Niveaux {
  value: string;
  viewValue: string;
}

@Injectable()
@Component({
  selector: 'app-inscription-page',
  standalone: true,
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule, ReactiveFormsModule, NgClass, NgFor, NgIf],
  templateUrl: './inscription-page.component.html',
  styleUrl: './inscription-page.component.scss'
})
export class InscriptionPageComponent {
  signUpForm: FormGroup = new FormGroup({});
  niveaux: number[] =[];
  formations = [
    { name: 'Cours Nice', niveaux: ['1', '2', '3', '4', '5', '6'] },
    { name: 'Cours Toulon', niveaux: ['1', '2', '3', '4', '5', '6'] },
    //{ name: 'Cours hebdomadaires', niveaux: ['1 et 2', '3 et 4', '5 et 6'] },
    { name: 'Cours Intensifs Aix', niveaux: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
    { name: 'Cours Soirs Aix', niveaux: ['1', '2', '3', '4', '5', '6'] },
    { name: 'Cours Vacances Scolaires Aix', niveaux: ['1', '2', '3', '4', '5', '6'] },
    { name: 'Cours Intensifs Marseille', niveaux: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] },
    { name: 'Cours Soirs Marseille', niveaux: ['1', '2', '3', '4', '5', '6'] },
    { name: 'Cours Vacances Scolaires Marseille', niveaux: ['1', '2', '3', '4', '5', '6'] },
  ];
  lieux = ['Nice', 'Marseille', 'URAPEDA SUD (Aix les Milles)', 'Toulon'];
  niveauxMarseille: string[] = [];
  niveauxVacances: string[] = [];
  niveauxHebdomadaires: string[] = [];
  niveauxSoir: string[] = [];
  niveauxCours: string[] = [];
  selectedFormation: string = '';
  

  serverErrorMessage: string = '';
  submitted = false;
  maxQuestionLength = 200;
  loading : boolean = false;
  isOver : boolean = false;

  constructor(
      
      private formBuilder: FormBuilder,
      @Inject(HttpClient) private http: HttpClient,
      private _snackBar : MatSnackBar,
      public pdfService: PdfService
  ) {
    
  }

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      sexe: [''],
      firstName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      lastName: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      email: ['', {validators: [Validators.required, Validators.email], updateOn: 'blur'}],
      birthdate: ['', [Validators.required, this.notBlank()]],
      profession: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z ]*$')]],
      adresse: ['', [Validators.required, this.notBlank(), Validators.required, Validators.maxLength(50), Validators.pattern('^[a-zA-Z0-9 ]*$')]],
      zip: ['', [Validators.required, this.notBlank(), Validators.required, Validators.pattern('^[0-9 ]*$')]],
      city: ['', [Validators.required, this.notBlank(), Validators.required,Validators.pattern('^[a-zA-Z ]*$')]],
      sessionChoisie: [''],
      niveauIntensifMarseille: [''],
      niveauVacances: [''],
      lieuVacances: [''],
      niveauHebdomadaire: [''],
      lieuHebdomadaire: [''],
      niveauSoir: [''],
      lieuSoir: [''],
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
      connaissanceSourd: ['', Validators.required],
      formation: ['', Validators.required],
      niveauLSF: ['', Validators.required],
      niveauAcquis: [''],
      lieuFormation: [''],
      //lieu: ['', Validators.required]
    });

  }
  niveauxx: Niveaux[] = [
    {value: '1', viewValue: '1'},
    {value: '2', viewValue: '1'},
    {value: '3', viewValue: '1'},
  ];
  onFormationChange() {
    const selectedFormation = this.signUpForm.get('formation')?.value;
    console.log('Selected Formation:', selectedFormation);
    this.selectedFormation = selectedFormation || '';

    const formation = this.formations.find(f => f.name === selectedFormation);

    if (formation) {
      this.niveauxCours = formation.niveaux;
      switch (selectedFormation) {
        case 'Cours intensifs Marseille':
          this.niveauxMarseille = formation.niveaux;
          break;
        case 'Cours intensifs Vacances Scolaires':
          this.niveauxVacances = formation.niveaux;
          break;
        case 'Cours hebdomadaires':
          this.niveauxHebdomadaires = formation.niveaux;
          break;
        case 'Cours du soir':
          this.niveauxSoir = formation.niveaux;
          break;
        default:
          this.niveauxMarseille = [];
          this.niveauxVacances = [];
          this.niveauxHebdomadaires = [];
          this.niveauxSoir = [];
          break;
      }
    }
  }
 
  

  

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
  get formation() {
    return this.signUpForm.get('formation');
  }
  get niveauLSF() { 
    return this.signUpForm.get('niveauLSF'); 
  }
  get niveauAcquis() {
     return this.signUpForm.get('niveauAcquis'); 
  }
  get lieuFormation() {
     return this.signUpForm.get('lieuFormation'); 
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

  public findInvalidControls() {
    const invalid = [];
    const controls = this.signUpForm.controls;
    for (const name in controls) {
        if (controls[name].invalid) {
            invalid.push(name);
        }
    }
    return invalid;
}

  onSaveUser(){
    // debugger;
    const obj = this.signUpForm.value;
    const pdfApiUrl = `${environment.apiLink}inscription/lsf`; // Lien de l'API pour générer le PDF
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${environment.authToken}`,
    });
    this.loading = true;
    // Change this URL to the good one (if u have one =)))
    this.http.post(pdfApiUrl, obj,  { headers: headers, responseType: 'text' }).subscribe({
      next: (response) => {
        this.isOver = true;
        this.loading = false;
        this._snackBar.open(`Merci ! Votre inscription a été enregistrée avec succès.  Vous serez automatiquement redirigé vers la page d'accueil.`,'OK',{
          duration: 7000,
          horizontalPosition : 'center',
          verticalPosition : 'top',
          panelClass: ['blue-snackbar']
        });
        setTimeout(() => {
          window.location.href = '/';
        }, 7000);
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