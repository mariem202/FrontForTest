import { Component } from '@angular/core';
import { ChequeService } from '../cheque.service';

@Component({
  selector: 'app-gestion-cheque',
  templateUrl: './gestion-cheque.component.html',
  styleUrls: ['./gestion-cheque.component.scss']
})
export class GestionChequeComponent {
  selectedCheque: any = null;
  cheques: any[] = [];
  filteredCheques: any[] = [];
  ribTireFilter: string = '';
  dateFilter: string = '';
  verificationFilter: string = 'all';
  displayedColumns: string[] = ['DATE_JOURNEE', 'CODE_AGENCE', 'NUM_LOT', 'NUM_LIGNE', 'RIB_TIRE', 'NUM_CREANCE', 'DATE_EMISSION', 'MONTANT', 'Details'];


  constructor(private chequeService: ChequeService) { }

  ngOnInit(): void {
    this.getCheques();
  }

  getCheques(): void {
    this.chequeService.getCheques().subscribe(
      (data) => {
        this.cheques = data;
        this.filteredCheques = data;
        console.log("che", this.cheques);
        this.filterCheques(); // Initialize filteredCheques with all cheques
      },
      (error) => {
        console.error('Erreur lors de la récupération des détails des chèques:', error);
      }
    );
  }

  filterCheques(): void {
    this.filteredCheques = this.cheques.filter(cheque => {
      const matchesRibTire = this.ribTireFilter ? cheque.RIB_TIRE.includes(this.ribTireFilter) : true;
      const matchesDate = this.dateFilter ? cheque.DATE_JOURNEE.includes(this.dateFilter) : true;
      const matchesVerification = this.verificationFilter === 'all' ||
        (this.verificationFilter === 'verified' && cheque.VERIFIER) ||
        (this.verificationFilter === 'not_verified' && !cheque.VERIFIER);

      return matchesRibTire && matchesDate && matchesVerification;
    });
  }

  verifyCheque(idChq: number): void {
    this.chequeService.verifyCheque(idChq).subscribe(response => {
      console.log(response);
      this.getCheques(); // Refresh the list after verification
    }, error => {
      console.error('Error verifying cheque:', error);
    });
  }
  showDetails(cheque: any): void {
    this.selectedCheque = cheque;
  }
}
