import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-facture',
  templateUrl: './facture.component.html',
  styleUrls: ['./facture.component.scss']
})
export class FactureComponent {
  @Input() factureData: any;
  currentDate = new Date();
  factureNumber = 'FAC-' + Math.floor(Math.random() * 10000);

  getMethodDetails(methodId: string) {
    return this.factureData.paiement.details[methodId] || [];
  }

  calculateSubtotal(methodId: string): number {
    return this.getMethodDetails(methodId).reduce((sum: number, item: any) => sum + item.price, 0);
  }
}
