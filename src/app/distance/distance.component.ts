import { Component, Inject, ViewChild } from '@angular/core';
import { AddDistanceComponent } from './add-distance/add-distance.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DistanceService } from '../Services/distance.service';

@Component({
  selector: 'app-distance',
  templateUrl: './distance.component.html',
  styleUrls: ['./distance.component.scss']
})
export class DistanceComponent {

 
@ViewChild('addDistanceForm') addDistanceComponent!: AddDistanceComponent;
 constructor(
    private distanceService : DistanceService
  ) { }
  
    private distanceDataCache?: { distance: number, duration: number };
displayedColumns: string[] = ['filialNamedepart', 'filialNameArrive', 'distanceKm'];
distances:any []=[]
 fromAddress: string = '';
  toAddress: string = '';

  distance: number = 0;
  duration: number = 0;
  ngOnInit(): void {
    this.loadDistances();
  }
  contentLoaded = false;

  ngAfterViewInit() {
    // Marquer le contenu comme chargé après un délai minimal
    setTimeout(() => {
      this.contentLoaded = true;
    }, 100);
  }
  

  handleFilialeChange(data: { from: string, to: string }) {
    this.fromAddress = data.from;
    this.toAddress = data.to;
    console.log("add",this.toAddress, "to ",this.fromAddress)
  }

   handleDistanceCalculated(event: { distance: number, duration: number }) {
    if (this.addDistanceComponent) {
      console.log("dist ",event.distance ,'min',event.duration)
      this.addDistanceComponent.updateDistance(event.distance, event.duration);
    } else {
      // Cache les données en attendant que le composant soit disponible
      this.distanceDataCache = event;
    }
  }
  loadDistances(): void {
    this.distanceService.getDistances().subscribe({
      next: (data) => {
        this.distances = data;
        //this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des transporteurs local', err);
      }
    });
  }
  handleDistanceAdded() {
    this.loadDistances(); // Recharge la liste des distances
  }


}
