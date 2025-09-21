import { Injectable } from '@angular/core';
import { AuthService } from 'src/app/Services/auth.service';

export interface Menu {
  state?: string;   // optionnel car un "sub" n'a pas forcément de state
  name: string;
  type: 'link' | 'sub';  // limité à "link" ou "sub"
  icon: string;
  children?: Menu[]; 
  roles?: string[];
}

const MENUITEMS: Menu[] = [
  { state: 'dashboard', name: 'Dashboard', type: 'link', icon: 'tab',roles: ['Administrateur'] },

  {
    name: 'Gestion Véhicules',
    type: 'sub',
    icon: 'directions_car',
    roles: ['Administrateur'],
    children: [
      { state: 'Voitures', name: 'Voitures', type: 'link', icon: 'directions_car' ,roles: ['Admin'] },
      { state: 'Categories', name: 'Catégories', type: 'link', icon: 'category',roles: ['Admin'] },
    ],
  },

  {
    name: 'Gestion Filiales',
    type: 'sub',
    icon: 'business',
    roles: ['Résponsable','Administrateur'],
    children: [
      { state: 'Filiales', name: 'Filiales', type: 'link', icon: 'apartment',roles: ['Résponsable','Administrateur'] },
      { state: 'Dist', name: 'Distance', type: 'link', icon: 'map' ,roles: ['Résponsable']},
     // { state: 'Order', name: 'Commandes', type: 'link', icon: 'shopping_cart',roles: ['Résponsable de filiale'] },
    ],
  },
  {
    name: 'Gestion Filiales',
    type: 'sub',
    icon: 'business',
    roles: ['Résponsable de filiale'],
    children: [
      { state: 'Order', name: 'Commandes', type: 'link', icon: 'shopping_cart',roles: ['Résponsable de filiale'] },
    ],
  },

  {
    name: 'Gestion des comptes',
    type: 'sub',
    icon: 'local_shipping',
    roles: ['Administrateur'],
    children: [
      { state: 'Transporteur', name: 'Utilisateurs', type: 'link', icon: 'local_shipping',roles: ['Administrateur'] },
      { state: 'Role', name: 'Roles', type: 'link', icon: 'assignment',roles: ['Administrateur'] },
      { state: 'TRFR', name: 'Transporteur.FR', type: 'link', icon: 'assignment',roles: ['Transporteur'] },

    ],
  },

  {
    name: 'Feuille de Route',
    type: 'sub',
    icon: 'supervisor_account',
    roles: ['Résponsable'],
    children: [
      { state: 'resFR', name: 'Responsable.FR', type: 'link', icon: 'person' ,roles: ['Résponsable']},
      { state: 'resAf', name: 'Responsable Affectation', type: 'link', icon: 'group_work' ,roles: ['Résponsable']},
    ],
  },

  {
    name: 'Opérations',
    type: 'sub',
    icon: 'work',
    roles: ['Administrateur'],
    children: [
      // { state: 'Dist', name: 'Distance', type: 'link', icon: 'map' },
      // { state: 'F-Route', name: 'Feuille de route', type: 'link', icon: 'assignment' },
      { state: 'Articles', name: 'Articles', type: 'link', icon: 'inventory' ,roles: ['Administrateur']},
      { state: 'Filds', name: 'Filds', type: 'link', icon: 'layers' ,roles: ['Administrateur']},
      { state: 'Facturation', name: 'Methode Paiement', type: 'link', icon: 'request_quote' ,roles: ['Administrateur']},
      { state: 'Tarif', name: 'Tarif', type: 'link', icon: 'price_change',roles: ['Administrateur'] },
    ],
  },
];



@Injectable()
export class MenuItems {
  constructor(private authService: AuthService) {}
  
  // getMenuitem(): Menu[] {
  //   const role = this.authService.getRole();
  //   return MENUITEMS;
  // }
  getMenuitem(): Menu[] {
    const role = this.authService.getRole(); // ex: "Admin" ou "Transporteur"
     console.log('le role de user ',role)
    if (!role) return [];
    // filtre les menus + enfants
    return MENUITEMS.filter(m => !m.roles || m.roles.includes(role));
  }
}
