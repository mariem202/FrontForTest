import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MegaMenuItem } from 'primeng/api';
import { forkJoin } from 'rxjs';
import { MethodeService } from 'src/app/Services/methode.service';

@Component({
  selector: 'app-config',
  templateUrl: './config.component.html',
  styleUrls: ['./config.component.scss']
})
export class ConfigComponent {
constructor(private paymentMethodService : MethodeService,
    public dialogRef: MatDialogRef<ConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data:{ voitureId: string, paymentMethods: any[], hasExistingConfig: boolean}
  ) {}

addMethods(): void {
  // 1. Filtrer les méthodes sélectionnées
  const selectedMethods = this.data.paymentMethods.filter(m => m.selected);
  
  if (selectedMethods.length === 0) {
    console.warn('Aucune méthode sélectionnée');
    return;
  }

  // 2. Préparer le payload
  const payload = selectedMethods.map((method, index) => ({
    voitureId: this.data.voitureId,
    paymentMethodId: method.id,  // Utilise l'ID de la méthode
  }));

  console.log('Payload à envoyer:', payload);

  // 3. Envoyer les requêtes
  forkJoin(
    payload.map(item => this.paymentMethodService.AffecterMethode(item))
  ).subscribe({
    next: (responses) => {
      console.log('Toutes les affectations réussies:', responses);
      this.dialogRef.close(true);  // Fermer le dialogue avec succès
    },
    error: (err) => {
      console.error('Erreur lors de l\'affectation:', err);
      // Gérer l'erreur (message à l'utilisateur, etc.)
    }
  });
}

  addFields(): void {
    //const selectedMethods = this.data.paymentMethods.filter(m => m.selected);
    // Fermer le dialogue et retourner les méthodes sélectionnées
    this.dialogRef.close();
  }

}
