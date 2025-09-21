
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { AppRoutes } from './app.routing';
import { AppComponent } from './app.component';
import { ToastModule } from 'primeng/toast';


import { FullComponent } from './layouts/full/full.component';
import { AppHeaderComponent } from './layouts/full/header/header.component';
import { AppSidebarComponent } from './layouts/full/sidebar/sidebar.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DemoMaterialModule } from './demo-material-module';

import { SharedModule } from './shared/shared.module';
import { SpinnerComponent } from './shared/spinner.component';
import { LoginComponent } from './login/login.component';
import { UsersComponent } from './users/users.component';
import { GestionChequeComponent } from './gestion-cheque/gestion-cheque.component';
import { GestionEffetComponent } from './gestion-effet/gestion-effet.component';
import { MatTableModule } from '@angular/material/table';
import { ModulesComponent } from './modules/modules.component';
import { PosteffetComponent } from './posteffet/posteffet.component';
import { PostChequeComponent } from './post-cheque/post-cheque.component';
import { GestionVoitureComponent } from './gestion-voiture/gestion-voiture.component';
import { GestionCategoriesComponent } from './gestion-categories/gestion-categories.component';
import { ActiverFilialComponent } from './activer-filial/activer-filial.component';
import { AddFilialeDialogComponentComponent } from './activer-filial/add-filiale-dialog-component/add-filiale-dialog-component.component';
import { AddEditCategoriesComponent } from './gestion-categories/add-edit-categories/add-edit-categories.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DistanceComponent } from './distance/distance.component';
import { AddDistanceComponent } from './distance/add-distance/add-distance.component';
import { AddEditvoitureComponent } from './gestion-voiture/add-editvoiture/add-editvoiture.component';
import { MapComponent } from './distance/map/map.component';
import { TransporteurComponent } from './transporteur/transporteur.component';
import { AddTransporteurComponent } from './transporteur/add-transporteur/add-transporteur.component';
import { RouteComponent } from './route/route.component';
import { SafePipe } from './pipes/safe.pipe';
import { ArticleComponent } from './article/article.component';
import { AddArticleComponent } from './article/add-article/add-article.component';
import { FildsComponent } from './filds/filds.component';
import { MethodComponent } from './method/method.component';
import { AddFildsComponent } from './filds/add-filds/add-filds.component';
import { AdMethodeComponent } from './method/ad-methode/ad-methode.component';
import { EditMethodeComponent } from './method/edit-methode/edit-methode.component';
import { FieldsDialogComponentComponent } from './method/fields-dialog-component/fields-dialog-component.component';
import { TarifComponent } from './tarif/tarif.component';
import { AddEditTarifComponent } from './tarif/add-edit-tarif/add-edit-tarif.component';
import { ConfigComponent } from './gestion-voiture/config/config.component';
import { FactureComponent } from './route/facture/facture.component';
import { VoituresTransporteurComponent } from './transporteur/voitures-transporteur/voitures-transporteur.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FilialeCommandeComponent } from './filiale-commande/filiale-commande.component';
import { CommandeCotidienneComponent } from './filiale-commande/commande-cotidienne/commande-cotidienne.component';
import { CommandeJourMemeComponent } from './filiale-commande/commande-jour-meme/commande-jour-meme.component';
import { FRTransporterComponent } from './frtransporter/frtransporter.component';
import { ValidationPopupComponent } from './route/validation-popup/validation-popup.component';
import { InscriptionComponent } from './inscription/inscription.component';
import { AuthComponent } from './auth/auth.component';
import { RegisterComponent } from './auth/register/register.component';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatExpansionModule } from '@angular/material/expansion';
import { GestionRoleComponent } from './gestion-role/gestion-role.component';
import { RoleDialogComponent } from './gestion-role/role-dialog/role-dialog.component';
import { AssignRoleDialogComponent } from './gestion-role/assign-role-dialog/assign-role-dialog.component';
import { RSFeuilleRouteComponent } from './rsfeuille-route/rsfeuille-route.component';
import { FeuilleRouteListComponent } from './rsfeuille-route/feuille-route-list/feuille-route-list.component';
import { FeuilleRouteValidationDialogComponent } from './rsfeuille-route/feuille-route-validation-dialog/feuille-route-validation-dialog.component';
import { FactureGeneratorComponent } from './rsfeuille-route/feuille-route-validation-dialog/facture-generator/facture-generator.component';
import { MatChipsModule } from '@angular/material/chips';
import { AppComparisonAnalysisComponent } from './rsfeuille-route/feuille-route-validation-dialog/app-comparison-analysis/app-comparison-analysis.component';
import { RejetDialogComponent } from './rsfeuille-route/feuille-route-validation-dialog/rejet-dialog/rejet-dialog.component';
import { AffectationComponent } from './affectation/affectation.component';
import { ForgetPasswordComponent } from './login/forget-password/forget-password.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { AccessDeniedComponent } from './access-denied/access-denied.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [

    AppComponent,
    FullComponent,
    AppHeaderComponent,
    SpinnerComponent,
    LoginComponent,
    UsersComponent,
    GestionChequeComponent,
    GestionEffetComponent,
    ModulesComponent,
    GestionVoitureComponent,
    GestionCategoriesComponent,
    ActiverFilialComponent,
    AddFilialeDialogComponentComponent,
    AddEditCategoriesComponent,
    DistanceComponent,
    AddDistanceComponent,
    AddEditvoitureComponent,
    MapComponent,
    TransporteurComponent,
    AddTransporteurComponent,
    RouteComponent,
    SafePipe,
    ArticleComponent,
    AddArticleComponent,
    FildsComponent,
    MethodComponent,
    AddFildsComponent,
    AdMethodeComponent,
    EditMethodeComponent,
    FieldsDialogComponentComponent,
    TarifComponent,
    AddEditTarifComponent,
    ConfigComponent,
    FactureComponent,
    VoituresTransporteurComponent,
    FilialeCommandeComponent,
    CommandeCotidienneComponent,
    CommandeJourMemeComponent,
    FRTransporterComponent,
    ValidationPopupComponent,
    InscriptionComponent,
    AuthComponent,
    RegisterComponent,
    GestionRoleComponent,
    RoleDialogComponent,
    AssignRoleDialogComponent,
    RSFeuilleRouteComponent,
    FeuilleRouteListComponent,
    FeuilleRouteValidationDialogComponent,
    FactureGeneratorComponent,
    AppComparisonAnalysisComponent,
    RejetDialogComponent,
    AffectationComponent,
    ForgetPasswordComponent,
    AccessDeniedComponent
    //PostChequeComponent,
    //PosteffetComponent,
    
  ],
  imports: [
    MatPaginatorModule,
    MatSortModule,
    BrowserModule,
    BrowserAnimationsModule,
    ConfirmDialogModule,
    DemoMaterialModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    HttpClientModule,
    AppSidebarComponent,
    SharedModule,
    RouterModule.forRoot(AppRoutes),
    MatTableModule,
    MatChipsModule,
    ToastModule

  ],
  providers: [
    {
      provide: LocationStrategy,
      useClass: PathLocationStrategy,
      
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },

    MessageService,
    ConfirmationService
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
