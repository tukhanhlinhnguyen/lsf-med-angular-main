import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accessibilite-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accessibilite-page.component.html',
  styleUrls: ['./accessibilite-page.component.scss']
})
export class AccessibilitePageComponent {
  termsConditions = [
    {
      title: 'MELANIE FAUS - Ostéopathe à Marseille',
      link: 'https://www.osteopathe-faus.fr/',
      image: 'assets/images/partners/otho.png'
    },
    {
      title: 'Théâtre Massalia',
      link: 'https://www.theatremassalia.com/',
      image: 'assets/images/partners/theatre-mas.png'
    },
    {
      title: 'Ville La Garde',
      link: 'https://www.ville-lagarde.fr/',
      image: 'assets/images/partners/ville.png'
    },
    {
      title: 'Wing Tsun Kung Fu AIWTKF',
      link: 'http://aiwtkf.com/',
      image: 'assets/images/partners/kungfu.png'
    },
    {
      title: 'Hôpitaux Universitaires de Marseille',
      link: 'http://fr.aphm.fr/service/uassm-m-unite-ambulatoire-surdite-et-sante-mentale-mediterranee-hopital-conception',
      image: 'assets/images/partners/logo_ap_hm_2020.svg'
    },
    {
      title: 'Relais 114',
      link: 'https://handicap.gouv.fr/le-114-le-numero-durgence-pour-personnes-sourdes-ou-malentendantes',
      image: 'assets/images/partners/Logo-ministere-Solidari.jpeg'
    },
    {
      title: 'La poste',
      link: 'https://localiser.laposte.fr/bouches-du-rhone/marseille/11eme-arrondissement/marseille-vallee-de-lhuveaune-ppdc-136600',
      image: 'assets/images/partners/la-poste.webp'
    },
    {
      title: 'La poste',
      link: 'https://www.lapostegroupe.com/fr/focus/nos-actions-sociales-et-societales/media-popin-ici-on-parle-la-langue-des-signes',
      image: 'assets/images/partners/la-poste.webp'
    },
    {
      title: 'École des Beaux-Arts de Marseille',
      link: 'https://www.beauxartsdemarseille.fr/lecole-ses-engagements/nous-connaitre/pisourde/',
      image: 'assets/images/partners/beaux-arts-de-marseille.svg'
    },
    {
      title: 'Handisport 13',
      link: 'https://handisport13.fr/',
      image: 'assets/images/partners/Handisport 13.jpg'
    }
  ];
}
