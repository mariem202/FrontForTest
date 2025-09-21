import { Routes } from '@angular/router';

import { FullComponent } from './layouts/full/full.component';
import { AuthComponent } from './auth/auth.component';
import { GestionVoitureComponent } from './gestion-voiture/gestion-voiture.component';
import { GestionCategoriesComponent } from './gestion-categories/gestion-categories.component';
import { ActiverFilialComponent } from './activer-filial/activer-filial.component';
import { DistanceComponent } from './distance/distance.component';
import { TransporteurComponent } from './transporteur/transporteur.component';
import { RouteComponent } from './route/route.component';
import { ArticleComponent } from './article/article.component';
import { FildsComponent } from './filds/filds.component';
import { MethodComponent } from './method/method.component';
import { TarifComponent } from './tarif/tarif.component';
import { FilialeCommandeComponent } from './filiale-commande/filiale-commande.component';
import { FRTransporterComponent } from './frtransporter/frtransporter.component';
import { InscriptionComponent } from './inscription/inscription.component';
import { GestionRoleComponent } from './gestion-role/gestion-role.component';
import { RSFeuilleRouteComponent } from './rsfeuille-route/rsfeuille-route.component';
import { AffectationComponent } from './affectation/affectation.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { AccessDeniedComponent } from './access-denied/access-denied.component';

export const AppRoutes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      // {
      //   path: '',
      //   redirectTo: '/Effet',
      //   pathMatch: 'full'
      // },
      // {
      //   path: '',
      //   loadChildren:
      //     () => import('./material-component/material.module').then(m => m.MaterialComponentsModule)
      // },
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        canActivate: [authGuard],
        data: { roles: ['Administrateur'] }
      },
      {
        path: 'F-Route',
        component: RouteComponent, // Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable', 'Administrateur'] }
      }
      ,{
        path: 'Dist',
        component: DistanceComponent,
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable', 'Administrateur'] }
      }
      ,
      {
        path: 'Transporteur',
        component: TransporteurComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      }
      ,
      {
        path: 'Articles',
        component: ArticleComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },
      {
        path: 'Filds',
        component: FildsComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },
      {
        path: 'Facturation',
        component: MethodComponent, // Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },{
        path: 'Tarif',
        component: TarifComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },
      

      {
        path: 'Voitures',
        component: GestionVoitureComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      }    ,  
      {
        path: 'Filiales',
        component:  ActiverFilialComponent,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable', 'Administrateur'] }
      }  ,   
      {
        path: 'Categories',
        component: GestionCategoriesComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },
      {
        path: 'Order',
        component: FilialeCommandeComponent, // Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable de filiale'] }
      },{
        path: 'TRFR',
        component: FRTransporterComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Role',
        component: GestionRoleComponent, // Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Administrateur'] }
      },
      {
        path: 'resFR',
        component: RSFeuilleRouteComponent ,// Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable'] }
      },
      {
        path: 'resAf',
        component: AffectationComponent, // Ajoutez cette ligne pour la route Users
        canActivate: [authGuard, roleGuard],
        data: { expectedRoles: ['Résponsable'] }
      }
      
    ]
  },
  {
    path: 'login',
    component: AuthComponent // Ajoutez cette ligne pour le chemin de connexion
  },
  { path: 'access-denied', component: AccessDeniedComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
  ,

];
