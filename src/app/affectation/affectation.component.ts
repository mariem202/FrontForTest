import { Component } from '@angular/core';
import { CommandeService } from '../Services/commande.service';
import { User8serviceService } from '../Services/user8service.service';
import { VoitureServiceService } from '../Services/voiture-service.service';

@Component({
  selector: 'app-affectation',
  templateUrl: './affectation.component.html',
  styleUrls: ['./affectation.component.scss']
})
export class AffectationComponent {
  commandes: any[] = [];
  transporteurs: any[] = [];
  affectations: { [key: string]: string } = {};
  selectedCommande: any = null;

  displayedColumns = ['filiale', 'type', 'article', 'destination', 'poids', 'actions'];

  constructor(
    private orderService: CommandeService,
    private transporteurService: VoitureServiceService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.orderService.getCommandes().subscribe(data => this.commandes = data);
    this.transporteurService.getVoituresDispo().subscribe(data => this.transporteurs = data);
  }

  selectCommande(c: any) {
    this.selectedCommande = c;
  }

  // affecter(commande: any, transporteur: any) {
  //   this.affectations[commande.id] = transporteur.id;
  // }

  affecter(commande: any, transporteur: any) {
    console.log('id commande',commande.id,'id vehicule',transporteur.matricule)
    this.orderService.assignTransporter(commande.id, transporteur.matricule, { responseType: 'text' }) // ou vehicleId si tu l'as
      .subscribe({
        next: (res) => {
          console.log('Transporteur affecté avec succès', res);
          this.affectations[commande.id] = transporteur.id;
          alert('Affectation réussie ✅');
        },
        error: (err) => {
          console.error('Erreur lors de l’affectation', err);
          alert('Erreur lors de l’affectation ❌');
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
