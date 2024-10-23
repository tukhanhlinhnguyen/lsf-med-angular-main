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
            number: `96%`,
            title: `TAUX DE RÉUSSITE`
        },
        {
            icon: `flaticon-heart`,
            number: ` 99%`,
            title: `TAUX DE SATISFACTION`
        },
        {
            icon: `flaticon-share`,
            number: ` 96%`,
            title: `TAUX DE SATISFACTION SITE`
        },
        {
            icon: `flaticon-document`,
            number: `255`,
            title: `STAGIAIRES`
        },
        {
            icon: `flaticon-knowledge-1`,
            number: `1106`,
            title: `HEURES D’INTERVENTION SUR SITES`
        }
    ]

}