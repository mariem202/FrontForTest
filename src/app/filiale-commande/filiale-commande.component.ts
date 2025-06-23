import { Component } from '@angular/core';

@Component({
  selector: 'app-filiale-commande',
  templateUrl: './filiale-commande.component.html',
  styleUrls: ['./filiale-commande.component.scss']
})
export class FilialeCommandeComponent {
  selectedType: 'cotidienne' | 'jour-meme' | null = null;

  selectCommandType(type: 'cotidienne' | 'jour-meme') {
    this.selectedType = type;
  }
}
