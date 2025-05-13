import { Component } from '@angular/core';
import { EffetService } from '../effet.service';

@Component({
  selector: 'app-gestion-effet',
  templateUrl: './gestion-effet.component.html',
  styleUrls: ['./gestion-effet.component.scss']
})
export class GestionEffetComponent {
  effets: any[] = [];
  selectedCheque: any = null;
  displayedColumns: string[] = ['DATE_JOURNEE', 'CODE_AGENCE', 'NUM_LOT', 'RIB_TIRE', 'NUM_CREANCE', 'DATE_EMISSION', 'MONTANT', 'Details'];

  
  constructor(private effetService:EffetService ) { }

  ngOnInit(): void {
    this.getCheques();
  }
getCheques(): void {
    this.effetService.getCheques().subscribe(
      (data) => {
        this.effets = data;
        
        console.log("che", this.effets);
         // Initialize filteredCheques with all cheques
      },
      (error) => {
        console.error('Erreur lors de la récupération des détails des chèques:', error);
      }
    );
  }
  showDetails(cheque: any): void {
    this.selectedCheque = cheque;
  }
}
