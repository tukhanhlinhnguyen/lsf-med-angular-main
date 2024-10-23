import { Component } from '@angular/core';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { PdfService } from 'src/app/services/pdf.service';

@Component({
  selector: 'app-lsf-etrangere',
  templateUrl: './lsf-etrangere.component.html',
  styleUrl: './lsf-etrangere.component.scss'
})
export class LsfEtrangereComponent {

  currentTab = 'programme';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public pdfService: PdfService
  ) { }

  ngOnInit(): void {
    
    this.route.queryParams.subscribe(params => {
      console.log('params:', params)
      if(params && params['tab']) this.currentTab = params['tab'];
    });
  }
  formationData = [
    {
      niveau: '1',
      objectifs: 'Enrichir son signaire en langue des signes française. Pouvoir communiquer en LSF.',
      publicPrerequis: 'Tout public à partir de 15 ans',
      duree: '30 heures',
      moyens: `Séances en groupe de 4 à 12 personnes (jeux de rôles avec supports, visionnage de vidéos, exercices filmés, etc.). \n\nNotre salle de cours de Marseille est équipée d’un tableau numérique interactif (ordinateur portable et projecteur pour les autres lieux de formation).\n\n La formation est assurée par nos formateurs Sourds titulaires d’un DPCU Spécialisation de l’Enseignement de la LSF : \n Laure ARNAL\n Florence GUEGUEN\n Anthony BERARD\n Anne-Marie DEROZIER`,
      contenu: 'Grammaire : transferts de taille, de forme et de situation, proformes et iconicité. \n\nSignaire : dactylologie, objets, personnes, chiffres, famille, saisons, vêtements, sport…',
      suivi: 'Feuilles de présencepar demi journéeé margées par lestagiaire',
      evaluation: 'Contrôle continu des connaissances (exercices en groupe et en individuel) + Evaluation QCM'
    },
    {
      niveau: '2',
      publicPrerequis: 'Tout public à partir de 15 ans ayant suivi le niveau 1',
      duree: '30 heures',
      contenu: 'Grammaire : Transferts de taille, de forme et de situation, proformes, iconicité, expression faciale, placement dans l’espace, pronoms personnels et possessifs, etc. \n\nSignaire : ville/village, maison intérieur, villes de France, préparation de sortie, planning…',
    },
    {
      niveau: '3',
      publicPrerequis: 'Tout public à partir de 15 ans ayant suivi le niveau 2',
      duree: '30 heures',
      contenu: 'Grammaire : verbes directionnels, théorie du temps, causes conséquences. \n\nSignaire : Si/Pi, CV, entretien d’embauche, soins médicaux,…',
    }
  ];

  // Tabs
  switchTab(event: MouseEvent, tab: string) {
    const queryParams: Params = { tab: tab };
    event.preventDefault();
    this.router.navigate(
      [], 
      {
        relativeTo: this.route,
        queryParams, 
        queryParamsHandling: 'merge', // remove to replace all query params by provided
      }
    );
}

  // Accordion
  contentHeight: number = 0;
  openSectionIndex: number = -1;

  toggleSection(index: number): void {
      if (this.openSectionIndex === index) {
          this.openSectionIndex = -1;
      } else {
          this.openSectionIndex = index;
          this.calculateContentHeight();
      }
  }

  isSectionOpen(index: number): boolean {
      return this.openSectionIndex === index;
  }

  calculateContentHeight(): void {
      const contentElement = document.querySelector('.accordion-content');
      if (contentElement) {
          this.contentHeight = contentElement.scrollHeight;
      }
  }
}
