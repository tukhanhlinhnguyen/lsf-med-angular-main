import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFoundComponent } from './components/common/not-found/not-found.component';
import { HomeComponent } from './components/pages/home/home.component';
// import { ContactPageComponent } from './components/pages/contact-page/contact-page.component';
import { AboutPageComponent } from './components/pages/about-page/about-page.component';
// import { FaqPageComponent } from './components/pages/faq-page/faq-page.component';
import { PrivacyPolicyPageComponent } from './components/pages/privacy-policy-page/privacy-policy-page.component';
import { TermsConditionsPageComponent } from './components/pages/terms-conditions-page/terms-conditions-page.component';
// import { ProfileAuthenticationPageComponent } from './components/pages/profile-authentication-page/profile-authentication-page.component';
// import { TestimonialsPageComponent } from './components/pages/testimonials-page/testimonials-page.component';
// import { ForgotPasswordPageComponent } from './components/pages/forgot-password-page/forgot-password-page.component';
// import { InstructorsPageComponent } from './components/pages/instructors-page/instructors-page.component';
// import { SuccessStoriesPageComponent } from './components/pages/success-stories-page/success-stories-page.component';
// import { PricingPageComponent } from './components/pages/pricing-page/pricing-page.component';
// import { EventsPageComponent } from './components/pages/events-page/events-page.component';
// import { EventDetailsPageComponent } from './components/pages/event-details-page/event-details-page.component';
import { BlogGridPageComponent } from './components/pages/blog-grid-page/blog-grid-page.component';
// import { BlogRightSidebarPageComponent } from './components/pages/blog-right-sidebar-page/blog-right-sidebar-page.component';
import { BlogDetailsPageComponent } from './components/pages/blog-details-page/blog-details-page.component';
// import { CourseDetailsPageComponent } from './components/pages/course-details-page/course-details-page.component';
// import { CoursesGridPageComponent } from './components/pages/courses-grid-page/courses-grid-page.component';
// import { CoursesListPageComponent } from './components/pages/courses-list-page/courses-list-page.component';
// import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { EnrolledCoursesComponent } from './components/dashboard/enrolled-courses/enrolled-courses.component';
// import { WishlistComponent } from './components/dashboard/wishlist/wishlist.component';
// import { MyProfileComponent } from './components/dashboard/my-profile/my-profile.component';
// import { ActiveCoursesComponent } from './components/dashboard/active-courses/active-courses.component';
// import { OrdersListComponent } from './components/dashboard/orders-list/orders-list.component';
// import { ReviewsComponent } from './components/dashboard/reviews/reviews.component';
// import { CompletedCoursesComponent } from './components/dashboard/completed-courses/completed-courses.component';
// import { CartComponent } from './components/dashboard/cart/cart.component';
// import { EditProfileComponent } from './components/dashboard/edit-profile/edit-profile.component';
import { AccessibilitePageComponent } from './components/pages/accessibilite-page/accessibilite-page.component';
import { CgvPageComponent } from './components/pages/cgv-page/cgv-page.component';
import { InscriptionPageComponent } from './components/pages/inscription-page/inscription-page.component';
import { NosSitesInterventionPageComponent } from './components/pages/nos-sites-intervention/nos-sites-intervention.component';
import { OrganizationComponent } from './components/pages/organization/organization.component';
import { FicheTechniqueLsfComponent } from './components/pages/fiche-technique-lsf/fiche-technique-lsf.component';
import { LsfMarseilleComponent } from './components/pages/lsf-marseille/lsf-marseille.component';
import { LsfEtrangereComponent } from './components/pages/lsf-etrangere/lsf-etrangere.component';
import { LsfHorsMarseilleComponent } from './components/pages/lsf-hors-marseille/lsf-hors-marseille.component';
import { PiSourdVisComponent } from './components/pages/pi-sourd-vis/pi-sourd-vis.component';
import { ProgrammeFormationComponent } from './components/pages/programme-formation/programme-formation.component';
import { InstructorProfilePageComponent1 } from './components/pages/instructor-profile-page1/instructor-profile-page.component';
import { InstructorProfilePageComponent2 } from './components/pages/instructor-profile-page2/instructor-profile-page.component';
import { InstructorProfilePageComponent3 } from './components/pages/instructor-profile-page3/instructor-profile-page.component';
import { InstructorProfilePageComponent4 } from './components/pages/instructor-profile-page4/instructor-profile-page.component';
import { InstructorProfilePageComponent5 } from './components/pages/instructor-profile-page5/instructor-profile-page.component';
import { SensibilisationComponent } from './components/pages/sensibilisation/sensibilisation.component';
import { AtelierEnfantsComponent } from './components/pages/atelier-enfants/atelier-enfants.component';
import { UrapedaSudComponent } from './components/pages/urapeda-sud/urapeda-sud.component';
import { TenueStandComponent } from './components/pages/tenue-stand/tenue-stand.component';

import { CarouselModule } from 'ngx-owl-carousel-o';

const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'about', component: AboutPageComponent},
    // {path: 'instructors', component: InstructorsPageComponent},
    // {path: 'instructor-profile', component: InstructorProfilePageComponent},
    // {path: 'success-stories', component: SuccessStoriesPageComponent},
    // {path: 'pricing', component: PricingPageComponent},
    // {path: 'faq', component: FaqPageComponent},
    // {path: 'courses-grid', component: CoursesGridPageComponent},
    // {path: 'courses-list', component: CoursesListPageComponent},
    // {path: 'course-details', component: CourseDetailsPageComponent},
    // {path: 'events', component: EventsPageComponent},
    // {path: 'event-details', component: EventDetailsPageComponent},
    // {path: 'testimonials', component: TestimonialsPageComponent},
    {path: 'cgu', component: PrivacyPolicyPageComponent},
    {path: 'mentions-legales', component: TermsConditionsPageComponent},
    // {path: 'profile-authentication', component: ProfileAuthenticationPageComponent},
    // {path: 'forgot-password', component: ForgotPasswordPageComponent},
    {path: 'blog', component: BlogGridPageComponent},
    // {path: 'blog-right-sidebar', component: BlogRightSidebarPageComponent},
    {path: 'blog-page/:id', component: BlogDetailsPageComponent},
    // {path: 'contact', component: ContactPageComponent},
    {path: 'accessibilite', component: AccessibilitePageComponent},
    {path: 'nos-sites-intervention', component: NosSitesInterventionPageComponent},
    {path: 'cgv', component: CgvPageComponent},
    {path: 'inscription', component: InscriptionPageComponent},
    {path: 'organization', component: OrganizationComponent},
    {path: 'fiche-technique-lsf', component: FicheTechniqueLsfComponent},
    {path: 'lsf-marseille', component: LsfMarseilleComponent},
    {path: 'lsf-hors-marseille', component: LsfHorsMarseilleComponent},
    {path: 'lsf-etrangere', component: LsfEtrangereComponent},
    {path: 'pi-sourd-vis', component: PiSourdVisComponent},
    {path: 'programme-formation', component: ProgrammeFormationComponent},
    {path: 'profil-1', component: InstructorProfilePageComponent1},
    {path: 'profil-2', component: InstructorProfilePageComponent2},
    {path: 'profil-3', component: InstructorProfilePageComponent3},
    {path: 'profil-4', component: InstructorProfilePageComponent4},
    {path: 'profil-5', component: InstructorProfilePageComponent5},
    {path: 'sensibilisation', component: SensibilisationComponent},
    {path: 'atelier-pour-enfants', component: AtelierEnfantsComponent},
    {path: 'urapeda-sud', component: UrapedaSudComponent},
    {path: 'tenue-de-stand', component: TenueStandComponent},

    // {
    //     path: 'dashboard',
    //     component: DashboardComponent,
    //     children: [
    //         { path: 'enrolled-courses', component: EnrolledCoursesComponent },
    //         { path: 'wishlist', component: WishlistComponent },
    //         { path: 'my-profile', component: MyProfileComponent },
    //         { path: 'edit-profile', component: EditProfileComponent },
    //         { path: 'active-courses', component: ActiveCoursesComponent },
    //         { path: 'orders-list', component: OrdersListComponent },
    //         { path: 'reviews', component: ReviewsComponent },
    //         { path: 'completed-courses', component: CompletedCoursesComponent },
    //         { path: 'cart', component: CartComponent }
    //     ]
    // },
    // Here add new pages component

    {path: '**', component: NotFoundComponent} // This line will remain down from the whole pages component list
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'disabled' })],
    exports: [RouterModule]
})
export class AppRoutingModule { }