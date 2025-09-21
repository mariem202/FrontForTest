import { Component, OnInit, ViewChild } from '@angular/core';
import { CommandeService } from '../Services/commande.service';
import { VoitureServiceService } from '../Services/voiture-service.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-affectation',
  templateUrl: './affectation.component.html',
  styleUrls: ['./affectation.component.scss']
})
export class AffectationComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  commandes: any[] = [];
  transporteurs: any[] = [];
  affectations: { [key: string]: string } = {};
  selectedCommande: any = null;

  statutFilter: string = 'all';
  typeFilter: string = 'all';
  filteredCommandes: any[] = [];

  // Pour la pagination
  dataSource = new MatTableDataSource<any>([]);
  pageSize = 10;

  displayedColumns: string[] = ['filiale','type', 'article', 'destination','poids', 'statut', 'transporteur', 'actions'];

  constructor(
    private orderService: CommandeService,
    private vehiculeService: VoitureServiceService,
    private transporteurService: VoitureServiceService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.loadData();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  loadData() {
    this.orderService.getCommandes().subscribe(data => {
      this.commandes = data;
      console.log('les commandes ', this.commandes);
      
      // Initialiser filteredCommandes après avoir reçu les données
      this.filteredCommandes = [...this.commandes];
      this.applyFilters();
    });
    
    this.transporteurService.getVoituresDispo().subscribe(data => this.transporteurs = data);
  }

  getStatusText(commande: any): string {
    if (!commande.vehicleId || commande.vehicleId === '00000000-0000-0000-0000-000000000000') {
      return 'Non affectée';
    } else if (commande.statut === 'livree') {
      return 'Livrée';
    } else {
      return 'Affectée';
    }
  }
  
  getStatusColor(commande: any): string {
    const status = this.getStatusText(commande).toLowerCase();
    switch(status) {
      case 'non affectée': return 'warn';
      case 'affectée': return 'primary';
      case 'en cours': return 'accent';
      case 'livrée': return 'success';
      default: return '';
    }
  }
  
  // Méthodes pour les filtres - CORRIGÉES
  applyFilters() {
    // S'assurer que les commandes sont chargées avant de filtrer
    if (!this.commandes || this.commandes.length === 0) {
      this.filteredCommandes = [];
      this.updateDataSource();
      return;
    }
    
    this.filteredCommandes = this.commandes.filter(commande => {
      // Filtre par statut
      if (this.statutFilter !== 'all') {
        const status = this.getStatusText(commande).toLowerCase();
        
        // Mapping des valeurs du filtre vers les textes de statut
        const statusMapping: {[key: string]: string} = {
          'non_affectee': 'non affectée',
          'affectee': 'affectée',
          'en_cours': 'en cours',
          'livree': 'livrée'
        };
        
        if (status !== statusMapping[this.statutFilter]) {
          return false;
        }
      }
      
      // Filtre par type - CORRIGÉ
      if (this.typeFilter !== 'all') {
        // Vérifier si la commande a un typeCommande et le comparer
        if (!commande.typeCommande || commande.typeCommande !== this.typeFilter) {
          return false;
        }
      }
      
      return true;
    });
    this.updateDataSource();
    console.log('Filtres appliqués:', {
      statut: this.statutFilter,
      type: this.typeFilter,
      resultats: this.filteredCommandes.length
    });
  }

  updateDataSource() {
    // Mettre à jour les données de la source
    this.dataSource.data = this.filteredCommandes;
    
    // Si le paginator existe, mettre à jour sa longueur
    if (this.paginator) {
      // Forcer la mise à jour de la pagination
      setTimeout(() => {
        this.paginator.length = this.filteredCommandes.length;
        
        // Si on est sur une page qui n'existe plus, revenir à la première page
        const pageIndex = this.paginator.pageIndex;
        const pageSize = this.paginator.pageSize;
        const startIndex = pageIndex * pageSize;
        
        if (startIndex >= this.filteredCommandes.length && this.filteredCommandes.length > 0) {
          this.paginator.firstPage();
        }
      });
    }
  }

  onPageChange(event: any) {
    console.log('Changement de page:', event);
    console.log('Page size:', event.pageSize);
    console.log('Page index:', event.pageIndex);
    
    // Mettre à jour la taille de page si elle a changé
    this.pageSize = event.pageSize;
  }
  
  resetFilters() {
    this.statutFilter = 'all';
    this.typeFilter = 'all';
    this.applyFilters();
  }
  
  selectCommande(c: any) {
    this.selectedCommande = c;
  }

  affecter(commande: any, transporteur: any) {
    console.log('id commande', commande.id, 'id vehicule', transporteur);
    this.orderService.assignTransporter(commande.id, transporteur.matricule, { responseType: 'text' })
      .subscribe({
        next: (res) => {
          console.log('Transporteur affecté avec succès', res);
          this.vehiculeService.affecterVoiture(transporteur.matricule).subscribe({
            next: () => {
              console.log(`Voiture ${transporteur.matricule} mise en indisponible (affectée)`);
  
              // 🔄 Recharger la liste des voitures dispo
              this.transporteurService.getVoituresDispo().subscribe(data => {
                this.transporteurs = data;
                console.log("Transporteurs mis à jour après affectation :", this.transporteurs);
              });
            },
            error: (err) => console.error('Erreur lors de la mise à jour du véhicule', err)
          });
          this.affectations[commande.id] = transporteur.id;
          
          // Mettre à jour le statut de la commande dans la liste
          const index = this.commandes.findIndex(c => c.id === commande.id);
          if (index !== -1) {
            this.commandes[index].vehicleId = transporteur.matricule;
            // Mettre à jour également le nom du transporteur
            this.commandes[index].transporteurName = transporteur.transporteurName || transporteur.nom;
            this.loadData();
            this.applyFilters(); // Re-filtrer pour mettre à jour l'affichage
          }
          
          this.snackBar.open('Affectation réussie ✅', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
        },
        error: (err) => {
          console.error('Erreur lors de l\'affectation', err);
          this.snackBar.open('❌ Erreur lors de l\'affectation', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-error']
          });
        }
      });
  }
  
  affecterIA(commande: any) {
    const optimal = this.transporteurs.find(t => 
      t.disponible && t.capacite >= commande.poids
    );
    if (optimal) {
      this.affecter(commande, optimal);
      alert(`IA a sélectionné: ${optimal.nom}`);
    } else {
      alert('Aucun transporteur disponible pour cette commande');
    }
  }

  getAffectations() {
    return Object.entries(this.affectations).map(([commandeId, transporteurId]) => ({
      commande: this.commandes.find(c => c.id === commandeId),
      transporteur: this.transporteurs.find(t => t.id === transporteurId)
    }));
  }

  hasAffectations(): boolean {
    return Object.keys(this.affectations || {}).length > 0;
  }
}