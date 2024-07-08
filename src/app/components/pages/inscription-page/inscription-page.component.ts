import { Component } from '@angular/core';
import {FormGroup, FormControl, FormBuilder, Validators} from '@angular/forms';


@Component({
  selector: 'app-inscription-page',
  standalone: true,
  imports: [],
  templateUrl: './inscription-page.component.html',
  styleUrl: './inscription-page.component.scss'
})
export class InscriptionPageComponent {
  inscriptionForm = this.formBuilder.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    address: ['', Validators.required],
    job: ['', Validators.required],
    city: ['', Validators.required],
    sex: ['', Validators.required],
    zip: ['', Validators.required],
    mail: ['', Validators.required],
    tel: ['', Validators.required],
  })

  constructor(private formBuilder: FormBuilder) {}

}
