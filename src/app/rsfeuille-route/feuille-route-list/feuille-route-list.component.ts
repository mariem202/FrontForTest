import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FeuilleRouteValidationDialogComponent } from '../feuille-route-validation-dialog/feuille-route-validation-dialog.component';
import { FRouteService } from 'src/app/Services/froute.service';


@Component({
  selector: 'app-feuille-route-list',
  templateUrl: './feuille-route-list.component.html',
  styleUrls: ['./feuille-route-list.component.scss']
})
export class FeuilleRouteListComponent {
 

  FRoutes: any[] = [];
  activeTab: 'en_attente' | 'validee' | 'rejetee' = 'en_attente';
  isLoading = false;
  activeTabIndex = 0; // Utilisez un index numérique pour les onglets

  onTabChange(index: number): void {
    // Convertir l'index en valeur de statut si nécessaire
    this.activeTab = ['en_attente', 'validee', 'rejetee'][index] as 'en_attente' | 'validee' | 'rejetee';
  }
  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar ,
    private feuilleRouteService: FRouteService,
  ) {}

  ngOnInit(): void {

    this.loadFruilleRoutes();
    
    
  }

  loadFruilleRoutes(): void {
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
  get filteredFeuilles() {
    return this.FRoutes.filter(f => f.statut === this.activeTab);
  }

  openValidationDialog(feuille: FeuilleRoute): void {
    const dialogRef = this.dialog.open(FeuilleRouteValidationDialogComponent, {
      width: '800px',
      data: { feuille ,
        onValidate: (updatedFeuille: any) => this.handleValidation(updatedFeuille),
        onReject: (updatedFeuille: any) => this.handleRejection(updatedFeuille)

      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'validate') {
        this.validateFeuille(feuille.id);
      } else if (result?.action === 'reject') {
        this.rejectFeuille(feuille.id, result.commentaire);
      }
    });
  }

  private handleValidation(updatedFeuille: any): void {
    const index = this.FRoutes.findIndex(f => f.id === updatedFeuille.id);
    if (index !== -1) {
      this.FRoutes[index] = updatedFeuille;
      this.snackBar.open('Feuille validée', 'Fermer', { duration: 3000 });
    }
  }

  private handleRejection(updatedFeuille: any): void {
    const index = this.FRoutes.findIndex(f => f.id === updatedFeuille.id);
    if (index !== -1) {
      this.FRoutes[index] = updatedFeuille;
      this.snackBar.open('Feuille rejetée', 'Fermer', { duration: 3000 });
    }
  }
  validateFeuille(id: string): void {
    this.isLoading = true;
    setTimeout(() => {
      this.FRoutes = this.FRoutes.map(f => 
        f.id === id ? { ...f, statut: 'validee' } : f
      );
      this.snackBar.open('Feuille de route validée', 'Fermer', { duration: 3000 });
      this.isLoading = false;
    }, 2000);
  }

  rejectFeuille(id: string, commentaire: string): void {
    this.isLoading = true;
    setTimeout(() => {
      this.FRoutes = this.FRoutes.map(f => 
        f.id === id ? { ...f, statut: 'rejetee', commentaires: commentaire } : f
      );
      this.snackBar.open('Feuille de route rejetée', 'Fermer', { duration: 3000 });
      this.isLoading = false;
    }, 1500);
  }
  selectedTab = 0;
  getStatutBadge(statut: string): { text: string, color: string, icon: string } {
    switch (statut) {
      case "en_attente":
        return { text: "En attente", color: "accent", icon: "schedule" };
      case "validee":
        return { text: "Validée", color: "primary", icon: "check_circle" };
      case "rejetee":
        return { text: "Rejetée", color: "warn", icon: "cancel" };
      default:
        return { text: "Inconnu", color: "", icon: "help" };
    }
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
  getArticlesCount(articles: any[]): number {
    return articles.reduce((acc, art) => acc + art.quantite, 0);
  }
  get feuillesEnAttente() { return this.FRoutes.filter(f => f.validation === false && f.estRejetee === false); }
  get feuillesValidees() { return this.FRoutes.filter(f => f.validation === true && f.estRejetee === false) ; }
  get feuillesRejetees() { return this.FRoutes.filter(f => f.validation === false && f.estRejetee === true); }
}

interface Segment {
  depart: string;
  arrivee: string;
  distance: number;
}

interface Article {
  nom: string;
  quantite: number;
}

interface FeuilleRoute {
  id: string;
  transporteurName: string;
  vehiculeMatricule: string;
  vehiculeModele: string;
  dateCreation: string;
  statut: 'en_attente' | 'validee' | 'rejetee';
  segments: Segment[];
  distanceTotale: number;
  articles: Article[];
  poids: number;
  prixCalcule: number;
  commentaires?: string;
}
