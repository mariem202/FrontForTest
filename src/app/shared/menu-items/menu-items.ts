import { Injectable } from '@angular/core';

export interface Menu {
  state: string;
  name: string;
  type: string;
  icon: string;
}

const MENUITEMS = [
  { state: 'dashboard', name: 'Dashboard', type: 'link', icon: 'tab' },
  { state: 'Voitures', name: 'Voitures', type: 'link', icon: 'tab' },
  { state: 'Filiales', name: 'Filiales', type: 'link', icon: 'tab' },
  { state: 'Categories', name: 'Categories', type: 'link', icon: 'tab' },
  { state: 'Dist', type: 'link', name: 'Distance', icon: 'view_list' },
  { state: 'F-Route', type: 'link', name: 'Feuille-Route', icon: 'view_list' },
  { state: 'Transporteur', type: 'link', name: 'Transporteur', icon: 'view_list' },
  { state: 'Articles', type: 'link', name: 'Articles', icon: 'view_list' },
  { state: 'Filds', type: 'link', name: 'Filds', icon: 'view_list' },
  { state: 'Facturation', type: 'link', name: 'Facturation', icon: 'view_list' },
  { state: 'Tarif', type: 'link', name: 'Tarif', icon: 'view_list' },
  { state: 'Order', type: 'link', name: 'Filiale.Order', icon: 'view_list' },
  { state: 'TRFR', type: 'link', name: 'Transportor.FR', icon: 'view_list' },
  { state: 'resFR', type: 'link', name: 'Responsable.FR', icon: 'view_list' },

  // { state: 'button', type: 'link', name: 'Buttons', icon: 'crop_7_5' },
  // { state: 'grid', type: 'link', name: 'Grid List', icon: 'view_comfy' },
  // { state: 'lists', type: 'link', name: 'Lists', icon: 'view_list' },
  // { state: 'menu', type: 'link', name: 'Menu', icon: 'view_headline' },
  // { state: 'Effet', type: 'link', name: 'Effet', icon: 'tab' },
  // { state: 'Effets', type: 'link', name: 'Effets', icon: 'tab' },
  // { state: 'stepper', type: 'link', name: 'Stepper', icon: 'web' },
  // {
  //   state: 'expansion',
  //   type: 'link',
  //   name: 'Expansion Panel',
  //   icon: 'vertical_align_center'
  // },
  // { state: 'chips', type: 'link', name: 'Chips', icon: 'vignette' },
  // { state: 'toolbar', type: 'link', name: 'Toolbar', icon: 'voicemail' },
  // {
  //   state: 'progress-snipper',
  //   type: 'link',
  //   name: 'Progress snipper',
  //   icon: 'border_horizontal'
  // },
  // {
  //   state: 'progress',
  //   type: 'link',
  //   name: 'Progress Bar',
  //   icon: 'blur_circular'
  // },
  // {
  //   state: 'dialog',
  //   type: 'link',
  //   name: 'Dialog',
  //   icon: 'assignment_turned_in'
  // },
  // { state: 'tooltip', type: 'link', name: 'Tooltip', icon: 'assistant' },
  // { state: 'snackbar', type: 'link', name: 'Snackbar', icon: 'adb' },
  // { state: 'slider', type: 'link', name: 'Slider', icon: 'developer_mode' },
  // {
  //   state: 'slide-toggle',
  //   type: 'link',
  //   name: 'Slide Toggle',
  //   icon: 'all_inclusive'
  // }
];

@Injectable()
export class MenuItems {
  getMenuitem(): Menu[] {
    return MENUITEMS;
  }
}
