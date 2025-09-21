import { Component,Inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { RejetDialogComponent } from './rejet-dialog/rejet-dialog.component';
import { FRouteService } from 'src/app/Services/froute.service';
import { FactureGeneratorComponent } from './facture-generator/facture-generator.component';

@Component({
  selector: 'app-feuille-route-validation-dialog',
  templateUrl: './feuille-route-validation-dialog.component.html',
  styleUrls: ['./feuille-route-validation-dialog.component.scss']
})
export class FeuilleRouteValidationDialogComponent {
  // selectedFeuille: any;
  // selectedCommande: any;
  // showComparison = false;
  // isComparingWithAI = false;
  // isGeneratingFacture = false;
  // commentaireRejet = '';

  // constructor(
  //   public dialogRef: MatDialogRef<FeuilleRouteValidationDialogComponent>,
  //   @Inject(MAT_DIALOG_DATA) public data: any,
  //   private snackBar: MatSnackBar,
  //   private dialog: MatDialog
  // ) {
  //   this.selectedFeuille = data.feuille;
  //   this.selectedCommande = data.commande;
  // }

  // handleCompareWithAI() {
  //   this.isComparingWithAI = true;
  //   setTimeout(() => {
  //     this.showComparison = true;
  //     this.isComparingWithAI = false;
  //     this.showSnackbar('Analyse IA terminée', 'La comparaison avec la commande originale est disponible.');
  //   }, 3000);
  // }

  // handleValidation() {
  //   this.isGeneratingFacture = true;
  //   setTimeout(() => {
  //     this.dialogRef.close({ action: 'validate', feuilleId: this.selectedFeuille.id });
  //     this.isGeneratingFacture = false;
  //     this.showSnackbar('Feuille de route validée', 'La facture a été générée avec succès.');
  //   }, 2000);
  // }

  // openRejetDialog() {
  //   // const dialogRef = this.dialog.open(RejetDialogComponent, {
  //   //   width: '500px',
  //   //   data: { commentaire: this.commentaireRejet }
  //   // });

  //   // dialogRef.afterClosed().subscribe(result => {
  //   //   if (result) {
  //   //     this.commentaireRejet = result;
  //   //     this.handleRejet();
  //   //   }
  //   // });
  // }

  // handleRejet() {
  //   this.dialogRef.close({ 
  //     action: 'reject', 
  //     feuilleId: this.selectedFeuille.id, 
  //     commentaire: this.commentaireRejet 
  //   });
  //   this.showSnackbar('Feuille de route rejetée', 'Un email de notification a été envoyé au transporteur.');
  // }

  // private showSnackbar(message: string, action: string) {
  //   this.snackBar.open(message, action, {
  //     duration: 3000,
  //   });
  // }
  // onValidationRecommended(event: {shouldValidate: boolean, reason: string}) {
  //   if (event.shouldValidate) {
  //     this.snackBar.open("✅ Validation recommandée par l'IA: " + event.reason, 'Fermer', {
  //       duration: 5000,
  //     });
  //   } else {
  //     this.snackBar.open("⚠️ Rejet recommandé par l'IA: " + event.reason, 'Fermer', {
  //       duration: 5000,
  //       panelClass: ['snackbar-warning']
  //     });
  //   }
  // }

  isComparing = false;
  isValidating = false;

  constructor(
    public dialogRef: MatDialogRef<FeuilleRouteValidationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { feuille: any ,
      onValidate: (feuille: any) => void,
      onReject: (feuille: any) => void},
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private feuilleRouteService: FRouteService,
  ) {}
  
  compareWithAI(): void {
    this.isComparing = true;
    // Simulation de l'analyse IA
    setTimeout(() => {
      this.isComparing = false;
      this.snackBar.open('Analyse IA terminée', 'Fermer', { duration: 3000 });
    }, 2000);
  }

  // valider(): void {
  //   this.isValidating = true;
  //   // Simulation de la validation
  //   setTimeout(() => {
  //     this.isValidating = false;
  //     this.snackBar.open('Feuille de route validée avec succès', 'Fermer', { duration: 3000 });
  //     this.dialogRef.close(true);
  //   }, 1500);
  // }

  // valider(): void {
  //   this.isValidating = true;
    
  //   this.feuilleRouteService.validateFeuilleRoute(this.data.feuille.id).subscribe({
  //     next: (responseText: string) => {
        
  //       console.log('Réponse du serveur:', responseText); // "Update Done"
  //       this.snackBar.open('Feuille de route validée avec succès', 'Fermer', { duration: 3000 });
  //       this.dialogRef.close({ validated: true });
  //     },
  //     error: (err) => {
  //       // Cette partie ne devrait plus être atteinte pour les réponses 200
  //       console.error('Erreur lors de la validation', err);
  //       this.snackBar.open('Erreur lors de la validation', 'Fermer', { duration: 3000 });
  //       this.isValidating = false;
  //     }
  //   });
  // }

  FRoutes: any[] = [];
valider(): void {
  this.isValidating = true;
  
  this.feuilleRouteService.validateFeuilleRoute(this.data.feuille.id).subscribe({
    next: (updatedFeuille: any) => {
      // 1. Fermer le dialogue avec le résultat
      this.dialogRef.close({ 
        action: 'validate', 
        feuille: updatedFeuille 
      });
      
      // 2. Afficher notification
      this.snackBar.open('Feuille validée avec succès', 'Fermer', { 
        duration: 3000,
        panelClass: ['success-snackbar'] 
      });
    },
    error: (err) => {
      // 3. Gestion des erreurs
      console.error('Erreur validation', err);
      let errorMsg = 'Erreur lors de la validation';
      
      if (err.error?.message) {
        errorMsg = err.error.message;
      } else if (err.status === 0) {
        errorMsg = 'Erreur de connexion au serveur';
      }
      
      this.snackBar.open(errorMsg, 'Fermer', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    },
    complete: () => {
      // 4. Réinitialiser l'état
      this.isValidating = false;
    }
  });
}

  // valider(id: string): void {
  //   this.isLoading = true;
  //   this.feuilleRouteService.validateFeuilleRoute(id).subscribe({
  //     next: (updatedFeuille) => {
  //       // Mise à jour de la feuille dans FRoutes
  //       const index = this.FRoutes.findIndex(f => f.id === id);
  //       if (index !== -1) {
  //         this.FRoutes[index] = updatedFeuille;
  //       }
  //       this.snackBar.open('Feuille de route validée', 'Fermer', { duration: 3000 });
  //       this.isLoading = false;
  //     },
  //     error: (err) => {
  //       this.snackBar.open('Erreur lors de la validation', 'Fermer', { duration: 3000 });
  //       this.isLoading = false;
  //     }
  //   });
  // }

  // openRejetDialog(): void {
  //   const dialogRef = this.dialog.open(RejetDialogComponent, {
  //     width: '500px'
  //   });

  //   dialogRef.afterClosed().subscribe(commentaire => {
  //     if (commentaire) {
  //       this.snackBar.open('Feuille de route rejetée', 'Fermer', { duration: 3000 });
  //       this.dialogRef.close(false);
  //     }
  //   });
  // }

  openRejetDialog(feuilleId: string): void {
    const dialogRef = this.dialog.open(RejetDialogComponent, {
      width: '500px',
      data: { feuilleId: feuilleId }
    });
  
    dialogRef.afterClosed().subscribe(commentaire => {
      if (commentaire) {
        // Si un commentaire a été saisi, procéder au rejet
        this.rejeter(commentaire);
      }
    });
  
  }

  rejeter(commentaire: string): void {
   
    
    this.feuilleRouteService.rejectFeuilleRoute(this.data.feuille.id, commentaire).subscribe({
      next: (response: any) => {
        // Fermer le dialogue principal AVEC les informations de rejet
        this.dialogRef.close({ 
          action: 'reject', 
          feuilleId: this.data.feuille.id,
          commentaire: commentaire
        });
        
        this.snackBar.open('Feuille rejetée avec succès', 'Fermer', { duration: 3000 });
      },
      error: (err) => {
        console.error('Erreur rejet', err);
        this.snackBar.open('Erreur lors du rejet', 'Fermer', { duration: 3000 });
        
      }
    });
  }

  loadFeuillesRoute(): void {
    this.feuilleRouteService.getFroutes().subscribe({
      next: (data) => {
        this.FRoutes = data;
   
        // this.originalData = [...data]; // sauvegarde
        // this.dataSource.data = data;   // affichage initial
        console.log(this.FRoutes)
        //this.applyFilter();
        
      },
      error: (err) => console.error('Erreur chargement des feuille', err)
    });
  }
  
 
  
  get enAttenteCount(): number {
    return this.FRoutes.filter(f => f.validation === false && f.estRejetee === false).length;
  }
  get valideesCount(): number {
    return this.FRoutes.filter(f => f.validation === true && f.estRejetee === false).length;
  }

  get rejeteesCount(): number {
    return this.FRoutes.filter(f => f.validation === false && f.estRejetee === true).length;
  }
  get feuillesEnAttente() { return this.FRoutes.filter(f => f.validation === false && f.estRejetee === false); }
  get feuillesValidees() { return this.FRoutes.filter(f => f.validation === true && f.estRejetee === false) ; }
  get feuillesRejetees() { return this.FRoutes.filter(f => f.validation === false && f.estRejetee === true); }
}

export interface FeuilleRoute {
  id: string;
  matriculeVoiture: string;
  voiture: Voiture;
  distancesSegment: FeuilleRouteDistance[];
  articleId?: string;
  article?: Article;
  nbArticle?: number;
  poids?: number;
  autre?: string;
  autreValueInt?: number;
  autreValuestring?: string;
  distanceTotal: number;
  dateCeation: string;
  coutTotal: number;
  validation?: boolean; // true=validée, false=rejetée, undefined=en attente
}
export interface Voiture {
  id: string;
  matricule: string;
  modele: string;
  marque?: string;
  annee?: number;
}

export interface FeuilleRouteDistance {
  id: string;
  depart: string;
  arrivee: string;
  distance: number;
}

export interface Article {
  id: string;
  nom: string;
  description?: string;
}