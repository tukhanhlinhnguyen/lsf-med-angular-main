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
            number: `98%`,
            title: `Taux de satisfaction LSFMED 2024/2025`
        },
        {
            icon: `flaticon-heart`,
            number: ` 97%`,
            title: `Taux de satisfaction Formations professionnelles 2024/2025`
        },
        {
            icon: `flaticon-share`,
            number: ` 95%`,
            title: `Taux de réussite 2024/2025`
        },
        {
            icon: `flaticon-document`,
            number: `378`,
            title: `STAGIAIRES`
        },
        {
            icon: `flaticon-knowledge-1`,
            number: `634`,
            title: `HEURES D’INTERVENTION SUR SITES`
        }
    ]

}