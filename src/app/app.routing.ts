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
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'F-Route',
        component: RouteComponent // Ajoutez cette ligne pour la route Users
      }
      ,{
        path: 'Dist',
        component: DistanceComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Transporteur',
        component: TransporteurComponent // Ajoutez cette ligne pour la route Users
      }
      ,
      {
        path: 'Articles',
        component: ArticleComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Filds',
        component: FildsComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Facturation',
        component: MethodComponent // Ajoutez cette ligne pour la route Users
      },{
        path: 'Tarif',
        component: TarifComponent // Ajoutez cette ligne pour la route Users
      },
      

      {
        path: 'Voitures',
        component: GestionVoitureComponent // Ajoutez cette ligne pour la route Users
      }    ,  
      {
        path: 'Filiales',
        component:  ActiverFilialComponent// Ajoutez cette ligne pour la route Users
      }  ,   
      {
        path: 'Categories',
        component: GestionCategoriesComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Order',
        component: FilialeCommandeComponent // Ajoutez cette ligne pour la route Users
      },{
        path: 'TRFR',
        component: FRTransporterComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'Role',
        component: GestionRoleComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'resFR',
        component: RSFeuilleRouteComponent // Ajoutez cette ligne pour la route Users
      },
      {
        path: 'resAf',
        component: AffectationComponent // Ajoutez cette ligne pour la route Users
      }
    ]
  },
  {
    path: 'auth',
    component: AuthComponent // Ajoutez cette ligne pour le chemin de connexion
  },{
    path: 'inscription',
    component: InscriptionComponent // Ajoutez cette ligne pour le chemin de connexion
  },

];
