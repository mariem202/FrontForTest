import { Component } from '@angular/core';

@Component({
  selector: 'app-commande-jour-meme',
  templateUrl: './commande-jour-meme.component.html',
  styleUrls: ['./commande-jour-meme.component.scss']
})
export class CommandeJourMemeComponent {
  today = new Date();
  
  mockArticles = [
    {
      id: '1',
      name: 'Produit A',
      stock: 50
    },
    {
      id: '2', 
      name: 'Produit B',
      stock: 30
    },
    {
      id: '3',
      name: 'Produit C',
      stock: 20
    }
  ];

  submitUrgentCommand() {
    // Simulation de soumission
    console.log('Commande jour-même soumise');
    alert('Commande urgente créée (simulation)');
  }

  cancel() {
    // Simulation d'annulation
    console.log('Commande annulée');
    alert('Commande annulée (simulation)');
  }
}
