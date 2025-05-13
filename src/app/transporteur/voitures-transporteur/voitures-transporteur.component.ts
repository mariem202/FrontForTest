import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-voitures-transporteur',
  templateUrl: './voitures-transporteur.component.html',
  styleUrls: ['./voitures-transporteur.component.scss']
})
export class VoituresTransporteurComponent {
    constructor(@Inject(MAT_DIALOG_DATA) public data: { voitures: any[] }) {}

}
