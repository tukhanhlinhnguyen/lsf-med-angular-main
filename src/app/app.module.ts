import { NgModule } from '@angular/core';
import { NgxScrollTopModule } from 'ngx-scrolltop';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { Router, RouterModule } from '@angular/router';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { GraphQLModule } from './graphql.module';
import { AppRoutingModule } from './app-routing.module';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgxLoadingModule, ngxLoadingAnimationTypes } from "ngx-loading";


/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
import { AppComponent } from './app.component';
import { HomeComponent } from './components/pages/home/home.component';
import { NavbarComponent } from './components/common/navbar/navbar.component';
import { FooterComponent } from './components/common/footer/footer.component';
import { NotFoundComponent } from './components/common/not-found/not-found.component';
import { BlogComponent } from './components/common/blog/blog.component';
import { PartnerComponent } from './components/common/partner/partner.component';
import { FeaturesComponent } from './components/common/features/features.component';
import { SubscribeComponent } from './components/common/subscribe/subscribe.component';
import { FeedbackComponent } from './components/common/feedback/feedback.component';
import { InstructorsComponent } from './components/common/instructors/instructors.component';
import { AboutComponent } from './components/common/about/about.component';
import { FeaturedComponent } from './components/common/featured/featured.component';
import { CategoriesComponent } from './components/common/categories/categories.component';
import { CoursesComponent } from './components/common/courses/courses.component';
import { FeaturedCoursesComponent } from './components/common/featured-courses/featured-courses.component';
import { TopRatedCoursesComponent } from './components/common/top-rated-courses/top-rated-courses.component';
import { FunfactsComponent } from './components/common/funfacts/funfacts.component';
import { FeaturedBoxesComponent } from './components/common/featured-boxes/featured-boxes.component';
import { TopHeaderComponent } from './components/common/top-header/top-header.component';
import { OverviewComponent } from './components/common/overview/overview.component';
import { VideoComponent } from './components/common/video/video.component';
import { HomeBannerComponent } from './components/pages/home/home-banner/home-banner.component';
import { ContactPageComponent } from './components/pages/contact-page/contact-page.component';
import { AboutPageComponent } from './components/pages/about-page/about-page.component';
import { FaqPageComponent } from './components/pages/faq-page/faq-page.component';
import { PrivacyPolicyPageComponent } from './components/pages/privacy-policy-page/privacy-policy-page.component';
import { TermsConditionsPageComponent } from './components/pages/terms-conditions-page/terms-conditions-page.component';
import { ProfileAuthenticationPageComponent } from './components/pages/profile-authentication-page/profile-authentication-page.component';
import { TestimonialsPageComponent } from './components/pages/testimonials-page/testimonials-page.component';
import { ForgotPasswordPageComponent } from './components/pages/forgot-password-page/forgot-password-page.component';
import { InstructorsPageComponent } from './components/pages/instructors-page/instructors-page.component';
import { InstructorProfilePageComponent1 } from './components/pages/instructor-profile-page1/instructor-profile-page.component';
import { InstructorProfilePageComponent2 } from './components/pages/instructor-profile-page2/instructor-profile-page.component';
import { InstructorProfilePageComponent3 } from './components/pages/instructor-profile-page3/instructor-profile-page.component';

import { InstructorProfilePageComponent4 } from './components/pages/instructor-profile-page4/instructor-profile-page.component';

import { InstructorProfilePageComponent5 } from './components/pages/instructor-profile-page5/instructor-profile-page.component';
import { SuccessStoriesPageComponent } from './components/pages/success-stories-page/success-stories-page.component';
import { PricingPageComponent } from './components/pages/pricing-page/pricing-page.component';
import { EventsPageComponent } from './components/pages/events-page/events-page.component';
import { EventDetailsPageComponent } from './components/pages/event-details-page/event-details-page.component';
import { BlogGridPageComponent } from './components/pages/blog-grid-page/blog-grid-page.component';
import { BlogRightSidebarPageComponent } from './components/pages/blog-right-sidebar-page/blog-right-sidebar-page.component';
import { BlogDetailsPageComponent } from './components/pages/blog-details-page/blog-details-page.component';
import { BlogWidgetComponent } from './components/common/blog-widget/blog-widget.component';
import { CoursesGridPageComponent } from './components/pages/courses-grid-page/courses-grid-page.component';
import { CoursesListPageComponent } from './components/pages/courses-list-page/courses-list-page.component';
import { CourseDetailsPageComponent } from './components/pages/course-details-page/course-details-page.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EnrolledCoursesComponent } from './components/dashboard/enrolled-courses/enrolled-courses.component';
import { WishlistComponent } from './components/dashboard/wishlist/wishlist.component';
import { MyProfileComponent } from './components/dashboard/my-profile/my-profile.component';
import { ActiveCoursesComponent } from './components/dashboard/active-courses/active-courses.component';
import { ReviewsComponent } from './components/dashboard/reviews/reviews.component';
import { CompletedCoursesComponent } from './components/dashboard/completed-courses/completed-courses.component';
import { CartComponent } from './components/dashboard/cart/cart.component';
import { OrdersListComponent } from './components/dashboard/orders-list/orders-list.component';
import { EditProfileComponent } from './components/dashboard/edit-profile/edit-profile.component';
import { InscriptionPageEtrangerComponent } from './components/pages/lsf-etrangere/inscription-page-etranger/inscription-page-etranger.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ContactMapComponent } from './components/common/contact-map/contact-map.component';
import { LsfMarseilleComponent } from './components/pages/lsf-marseille/lsf-marseille.component';
import { LsfEtrangereComponent } from './components/pages/lsf-etrangere/lsf-etrangere.component';
import { PiSourdVisComponent } from './components/pages/pi-sourd-vis/pi-sourd-vis.component';
import { PsvProgrammeResumeComponent } from './components/pages/pi-sourd-vis/psv-programme-resume/psv-programme-resume.component';
import { PsvProgrammeDetailleComponent } from './components/pages/pi-sourd-vis/psv-programme-detaille/psv-programme-detaille.component';
import { PsvFicheTechniqueComponent } from './components/pages/pi-sourd-vis/psv-fiche-technique/psv-fiche-technique.component';
import { InscriptionPageVisComponent } from './components/pages/pi-sourd-vis/inscription-page-vis/inscription-page-vis.component';
import { LsfMarseilleSession1Component } from './components/pages/lsf-marseille/lsf-marseille-session1/lsf-marseille-session1.component';
import { LsfMarseilleSession2Component } from './components/pages/lsf-marseille/lsf-marseille-session2/lsf-marseille-session2.component';
import { LsfMarseilleSession3Component } from './components/pages/lsf-marseille/lsf-marseille-session3/lsf-marseille-session3.component';
import { LsfMarseilleCoursDuSoirComponent } from './components/pages/lsf-marseille/lsf-marseille-cours-du-soir/lsf-marseille-cours-du-soir.component';
import { LsfHorsMarseilleComponent } from './components/pages/lsf-hors-marseille/lsf-hors-marseille.component';
import { LsfHorsMarseilleCoursSoirsNiceComponent } from './components/pages/lsf-hors-marseille/lsf-hors-marseille-cours-soirs-nice/lsf-hors-marseille-cours-soirs-nice.component';
import { LsfHorsMarseilleCoursSoirsToulonComponent } from './components/pages/lsf-hors-marseille/lsf-hors-marseille-cours-soirs-toulon/lsf-hors-marseille-cours-soirs-toulon.component';
import { ProgrammeFormationComponent } from './components/pages/programme-formation/programme-formation.component';
import { ProgrammeFormationA1Component } from './components/pages/programme-formation/programme-formation-a1/programme-formation-a1.component';
import { ProgrammeFormationA2Component } from './components/pages/programme-formation/programme-formation-a2/programme-formation-a2.component';
import { ProgrammeFormationB1Component } from './components/pages/programme-formation/programme-formation-b1/programme-formation-b1.component';
import { ProgrammeFormationB2Component } from './components/pages/programme-formation/programme-formation-b2/programme-formation-b2.component';
import { UrapedaSudComponent } from './components/pages/urapeda-sud/urapeda-sud.component';
import { AlertComponent } from './components/common/alert/alert.component';

@NgModule({
    declarations: [
        AppComponent,
        HomeComponent,
        NavbarComponent,
        FooterComponent,
        NotFoundComponent,
        BlogComponent,
        PartnerComponent,
        FeaturesComponent,
        SubscribeComponent,
        FeedbackComponent,
        InstructorsComponent,
        AboutComponent,
        FeaturedComponent,
        CategoriesComponent,
        CoursesComponent,
        FeaturedCoursesComponent,
        TopRatedCoursesComponent,
        FunfactsComponent,
        FeaturedBoxesComponent,
        TopHeaderComponent,
        OverviewComponent,
        VideoComponent,
        HomeBannerComponent,
        ContactPageComponent,
        AboutPageComponent,
        FaqPageComponent,
        PrivacyPolicyPageComponent,
        TermsConditionsPageComponent,
        ProfileAuthenticationPageComponent,
        TestimonialsPageComponent,
        ForgotPasswordPageComponent,
        InstructorsPageComponent,
        
        SuccessStoriesPageComponent,
        PricingPageComponent,
        EventsPageComponent,
        EventDetailsPageComponent,
        BlogGridPageComponent,
        BlogRightSidebarPageComponent,
        BlogDetailsPageComponent,
        BlogWidgetComponent,
        CoursesGridPageComponent,
        CoursesListPageComponent,
        CourseDetailsPageComponent,
        DashboardComponent,
        EnrolledCoursesComponent,
        WishlistComponent,
        MyProfileComponent,
        ActiveCoursesComponent,
        ReviewsComponent,
        CompletedCoursesComponent,
        CartComponent,
        OrdersListComponent,
        EditProfileComponent,    
        ContactMapComponent,
        LsfMarseilleComponent,
        LsfEtrangereComponent,
        PiSourdVisComponent,
        PsvProgrammeResumeComponent,
        PsvProgrammeDetailleComponent,
        PsvFicheTechniqueComponent,
        InscriptionPageVisComponent,
        LsfMarseilleSession1Component,
        LsfMarseilleSession2Component,
        LsfMarseilleSession3Component,
        LsfMarseilleCoursDuSoirComponent,
        LsfHorsMarseilleComponent,
        LsfHorsMarseilleCoursSoirsNiceComponent,
        LsfHorsMarseilleCoursSoirsToulonComponent,
        ProgrammeFormationComponent,
        ProgrammeFormationA1Component,
        ProgrammeFormationA2Component,
        ProgrammeFormationB1Component,
        ProgrammeFormationB2Component,
        InstructorProfilePageComponent1,
        InstructorProfilePageComponent2,
        InstructorProfilePageComponent3,
        InstructorProfilePageComponent4,
        InstructorProfilePageComponent5,
        UrapedaSudComponent,
        InscriptionPageEtrangerComponent,
        AlertComponent,
    ],
    imports: [
        BrowserModule,
        RouterModule,
        FormsModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        HttpClientModule,
        NgxScrollTopModule,
        CarouselModule,
        GraphQLModule,
        NgxSkeletonLoaderModule,
        PdfViewerModule,
        NgxLoadingModule.forRoot({
            animationType: ngxLoadingAnimationTypes.circleSwish,
            backdropBackgroundColour: "rgba(0,0,0,0.8)",
            backdropBorderRadius: "4px",
            primaryColour: "#ffffff",
            secondaryColour: "#ffffff",
            tertiaryColour: "#ffffff",
            fullScreenBackdrop:true
        }),
    ],
    providers: [
    provideAnimationsAsync()
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }