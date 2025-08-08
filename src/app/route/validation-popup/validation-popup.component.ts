import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FRouteService } from 'src/app/Services/froute.service';
// import * as L from 'leaflet';
// import { latLng, tileLayer, polyline, marker, icon } from 'leaflet';
// import { LeafletModule } from '@asymmetrik/ngx-leaflet';


@Component({
  selector: 'app-validation-popup',
  templateUrl: './validation-popup.component.html',
  styleUrls: ['./validation-popup.component.scss']
})
export class ValidationPopupComponent {
  validationHistory: any[] = [];



  constructor(
    public dialogRef: MatDialogRef<ValidationPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private validationService: FRouteService
  ) {
    this.loadValidationHistory();

  }
 


  
  // async drawRoute() {
  //   if (!this.map) return;
  //   // Ici vous devrez convertir les noms de filiales en coordonnées GPS
  //   // Pour l'exemple, je vais utiliser des coordonnées fictives
    
  //   // Exemple de mapping filiale -> coordonnées (à remplacer par vos vraies données)
  //   const filialCoordinates: Record<string, L.LatLng> = {
  //     'Jedida': latLng(36.8, 10.1),
  //     'Mazraa': latLng(36.8, 10.2),
  //     // Ajoutez toutes vos filiales ici...
  //   };

  //   // Créer les waypoints dans l'ordre du parcours
  //   this.data.distances.forEach((segment: DistanceSegment) => {
  //     const start = filialCoordinates[segment.filialNamedepart];
  //     const end = filialCoordinates[segment.filialNameArrive];
      
  //     if (start && end) {
  //       this.waypoints.push(start, end);
        
  //       // Ajouter des marqueurs pour chaque point
  //       this.mapLayers.push(
  //         marker(start, {
  //           icon: icon({
  //             iconSize: [25, 41],
  //             iconAnchor: [13, 41],
  //             iconUrl: 'assets/marker-icon.png',
  //             shadowUrl: 'assets/marker-shadow.png'
  //           })
  //         }).bindPopup(`<b>${segment.filialNamedepart}</b>`)
  //       );
  //     }
  //   });

  //   // Dessiner la ligne de parcours
  //   if (this.waypoints.length > 1) {
  //     this.mapLayers.push(
  //       polyline(this.waypoints, {
  //         color: '#0066ff',
  //         weight: 5,
  //         opacity: 0.7,
  //         lineJoin: 'round'
  //       })
  //     );
      
  //     // Ajuster la vue pour voir tout le parcours
  //     this.map.fitBounds(L.polyline(this.waypoints).getBounds());
  //   }
  // }

  // private drawRoute(map: L.Map) {
  //   // 1. Vérifiez les coordonnées des filiales
  //   const filialCoordinates: Record<string, L.LatLng> = {
  //     'Jedida': L.latLng(36.8, 10.1),  // Coordonnées exactes
  //     'Mazraa': L.latLng(36.8, 10.2),
  //     // Ajoutez toutes vos filiales avec leurs vraies coordonnées GPS
  //   };
  
  //   // 2. Réinitialisez les waypoints
  //   this.waypoints = [];
  //   this.mapLayers = [];
  
  //   // 3. Créez les marqueurs et waypoints
  //   this.data.distances.forEach((segment: any) => {
  //     const start = filialCoordinates[segment.filialNamedepart];
  //     const end = filialCoordinates[segment.filialNameArrive];
      
  //     if (start && end) {
  //       // Ajoutez les points au tracé
  //       this.waypoints.push(start, end);
        
  //       // Créez un marqueur pour le point de départ
  //       this.mapLayers.push(
  //         L.marker(start, {
  //           icon: L.icon({
  //             iconSize: [25, 41],
  //             iconAnchor: [13, 41],
  //             iconUrl: 'assets/marker-icon.png',
  //             shadowUrl: 'assets/marker-shadow.png'
  //           })
  //         }).bindPopup(`<b>Départ: ${segment.filialNamedepart}</b>`)
  //       );
  //     }
  //   });
  
  //   // 4. Tracez la ligne seulement si on a au moins 2 points
  //   if (this.waypoints.length >= 2) {
  //     const polyline = L.polyline(this.waypoints, {
  //       color: '#FF0000',  // Rouge pour mieux voir
  //       weight: 5,
  //       opacity: 0.7,
  //       lineJoin: 'round'
  //     });
      
  //     this.mapLayers.push(polyline);
  //     map.fitBounds(polyline.getBounds());
  //   } else {
  //     console.warn('Pas assez de points pour tracer un itinéraire');
  //   }
  // }


  loadValidationHistory() {
    // this.validationService.getValidationHistory(this.data.id).subscribe({
    //   next: (history) => this.validationHistory = history,
    //   error: (err) => console.error('Erreur historique', err)
    // });
  }

  // validate() {
  //   // this.validationService.validate(this.data.id).subscribe({
  //   //   next: () => {
  //   //     this.data.validation = true;
  //   //     this.loadValidationHistory(); // Rafraîchir l'historique
  //   //   },
  //   //   error: (err) => console.error('Erreur validation', err)
  //   // });
  // }

  commentaire = '';
  validate(): void {
    this.dialogRef.close('validate');
  }

  reject(): void {
    if (this.commentaire.trim()) {
      this.dialogRef.close('reject');
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
interface DistanceSegment {
  id: string;
  originBranchId: string;
  filialNamedepart: string;
  destinationBranchId: string;
  filialNameArrive: string;
  distanceKm: number;
  estimatedDuration: any; // Vous pouvez typer plus précisément si nécessaire
  transportCost: number;
}