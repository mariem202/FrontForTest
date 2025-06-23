import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import * as L from 'leaflet';
// @ts-ignore
import 'leaflet-routing-machine';
// Déclaration d'interface étendue pour le contrôle de routage
declare module 'leaflet' {
  let Routing: {
    control: (options: RoutingControlOptions) => RoutingControl;
    osrmv1: (options: { serviceUrl: string }) => any;
  };

  interface RoutingControlOptions {
    waypoints: L.LatLng[];
    routeWhileDragging?: boolean;
    showAlternatives?: boolean;
    addWaypoints?: boolean;
    draggableWaypoints?: boolean;
    fitSelectedRoutes?: boolean;
    show?: boolean;
    router?: any;
    lineOptions?: {
      styles?: { color: string; opacity: number; weight: number }[];
    };
  }

  interface RoutingControl extends L.Control {
    getWaypoints(): L.LatLng[];
    setWaypoints(waypoints: L.LatLng[]): void;
    on(event: string, callback: (e: any) => void): this;
    addTo(map: L.Map): this;
  }
}

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})


export class MapComponent {

  
//   private map: any;
//   private routingControl: any;

//   distanceInKm: string = '';

//   ngOnInit(): void {
//     this.initMap();
//   }

//   initMap(): void {
//     this.map = L.map('map').setView([36.8065, 10.1815], 13); // Tunis

//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       attribution: '© OpenStreetMap'
//     }).addTo(this.map);

//     this.setupRouting();
//   }

//   setupRouting() {
//   let waypoints: L.LatLng[] = [];

//   this.map.on('click', (e: any) => {
//     const latlng = e.latlng;
//     L.marker(latlng).addTo(this.map);
//     waypoints.push(latlng);

//     // Quand deux points sont sélectionnés, on trace l'itinéraire
//     if (waypoints.length === 2) {
//       // @ts-ignore
//       this.routingControl = L.Routing.control({
//         waypoints: waypoints,
//         routeWhileDragging: false,
//         show: false, // ne pas afficher le panneau blanc
//         addWaypoints: false,
//         draggableWaypoints: false,
//         createMarker: function(i: number, wp: any) {
//           return L.marker(wp.latLng, {
//             draggable: true
//           });
//         }
//       })
//       .on('routesfound', (e: any) => {
//         const routes = e.routes;
//         const summary = routes[0].summary;
//         const distance = summary.totalDistance / 1000; // En km
//         this.distanceInKm = distance.toFixed(2) + ' km';
//         console.log('Distance:', this.distanceInKm);
//       })
//       .addTo(this.map);

//       // Empêcher d'ajouter plus de deux points
//       this.map.off('click');
//     }
//   });
// }


 @Input() from!: string;
  @Input() to!: string;
  @Output() onDistanceCalculated = new EventEmitter<{ distance: number, duration: number }>();

  private map!: L.Map;
  private routingControl!: L.RoutingControl;
  private startMarker!: L.Marker;
  private endMarker!: L.Marker;

  ngOnInit(): void {
    this.initializeMap();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['from'] || changes['to']) && this.from && this.to) {
      this.geocodeAndRoute();
    }
  }

  private initializeMap(): void {
    this.map = L.map('map').setView([36.8, 10.2], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);
  }

  private async geocodeAndRoute(): Promise<void> {
    try {
      const fromCoords = await this.geocodeAddress(this.from);
      const toCoords = await this.geocodeAddress(this.to);

      this.clearPreviousRoute();

      this.startMarker = L.marker(fromCoords, {
        icon: L.icon({
          iconUrl: 'assets/leaflet/marker-icon.png',
          shadowUrl: 'assets/leaflet/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41]
        })
      }).addTo(this.map).bindPopup(`Départ: ${this.from}`);

      this.endMarker = L.marker(toCoords, {
        icon: L.icon({
          iconUrl: 'assets/marker-icon.png',
          shadowUrl: 'assets/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41]
        })
      }).addTo(this.map).bindPopup(`Arrivée: ${this.to}`);

      const bounds = L.latLngBounds([fromCoords, toCoords]);
      this.map.fitBounds(bounds, { padding: [50, 50] });

      this.setupRoutingControl(fromCoords, toCoords);

    } catch (error: any) {
      console.error('Erreur:', error);
      alert(`Erreur: ${error.message}`);
    }
  }

  private geocodeAddress(address: string): Promise<L.LatLng> {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&countrycodes=tn`;
    
    return fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Erreur réseau');
        return response.json();
      })
      .then(data => {
        if (!data || data.length === 0) {
          throw new Error(`Adresse "${address}" introuvable`);
        }
        return L.latLng(
          parseFloat(data[0].lat),
          parseFloat(data[0].lon)
        );
      });
  }

  private clearPreviousRoute(): void {
    if (this.startMarker) this.map.removeLayer(this.startMarker);
    if (this.endMarker) this.map.removeLayer(this.endMarker);
    if (this.routingControl) this.map.removeControl(this.routingControl);
  }

  private setupRoutingControl(from: L.LatLng, to: L.LatLng): void {
    const routeOptions: L.RoutingControlOptions = {
      waypoints: [from, to],
      routeWhileDragging: false,
      showAlternatives: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
      router: L.Routing.osrmv1({
        serviceUrl: 'https://router.project-osrm.org/route/v1'
      }),
      lineOptions: {
        styles: [{ color: '#3f51b5', opacity: 0.7, weight: 5 }]
      }
    };

    this.routingControl = L.Routing.control(routeOptions)
      .on('routesfound', (e) => {
        const routes = e.routes;
        if (routes && routes.length > 0) {
          const summary = routes[0].summary;
          const distanceKm = summary.totalDistance / 1000;
          const durationMin = Math.round(summary.totalTime / 60);
          console.log('Distance:', distanceKm, 'km');
      console.log('Duration:', durationMin, 'minutes');
          this.onDistanceCalculated.emit({
            distance: distanceKm,
            duration: durationMin
          });
        }
      });

    this.routingControl.addTo(this.map);
  }
}
