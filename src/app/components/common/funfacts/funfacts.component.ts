import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-funfacts',
    templateUrl: './funfacts.component.html',
    styleUrls: ['./funfacts.component.scss']
})
export class FunfactsComponent {

    constructor(
        public router: Router
    ) { }

    funfactBox = [
        {
            icon: `flaticon-tick`,
            number: `95%`,
            title: `TAUX DE RÉUSSITE`
        },
        {
            icon: `flaticon-heart`,
            number: ` 98,6%`,
            title: `TAUX DE SATISFACTION`
        },
        {
            icon: `flaticon-document`,
            number: `282`,
            title: `STAGIAIRES`
        },
        {
            icon: `flaticon-knowledge-1`,
            number: `1420`,
            title: `HEURES D’INTERVENTION SUR SITES`
        }
    ]

}