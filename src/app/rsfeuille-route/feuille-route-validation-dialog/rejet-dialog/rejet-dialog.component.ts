import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FRouteService } from 'src/app/Services/froute.service';

@Component({
  selector: 'app-rejet-dialog',
  templateUrl: './rejet-dialog.component.html',
  styleUrls: ['./rejet-dialog.component.scss']
})
export class RejetDialogComponent {
  commentaire = '';

  constructor(public dialogRef: MatDialogRef<RejetDialogComponent>,@Inject(MAT_DIALOG_DATA) public data: { feuilleId: string },
  private feuilleRouteService: FRouteService,
  private snackBar: MatSnackBar) {}

  confirmRejet(): void {
    if (!this.commentaire) {
      this.snackBar.open('Veuillez saisir un commentaire', 'Fermer', { duration: 3000 });
      return;
    }

    

    this.feuilleRouteService.rejectFeuilleRoute(this.data.feuilleId, this.commentaire).subscribe({
      next: () => {
        this.snackBar.open('Feuille rejetée avec succès', 'Fermer', { duration: 3000 });
        this.dialogRef.close(this.commentaire);
        // Ferme le dialogue et retourne true
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.snackBar.open('Erreur lors du rejet', 'Fermer', { duration: 5000 });
      }
    });
  }

  
}
