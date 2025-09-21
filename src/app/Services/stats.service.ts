import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';   // <-- ⚡ ici : ajout de "of"
import { map, catchError } from 'rxjs/operators'; 

@Injectable({
  providedIn: 'root'
})
export class StatsService {

  private baseUrl = 'http://localhost:5000';// ex: 'http://localhost:5000'

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/Categories/GetAllCategories`);
  }
  getusers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/User`);
  }

   getlocalusers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/Transorteur/GetAllTransorteurs`);
  }
  getRouteStats(): Observable<RouteStats> {
    const url = `${this.baseUrl}/api/FRoute/GetRouteStats`;
    return this.http.get<any>(url).pipe(
      map(res => ({
        validated: res.Validated ?? res.validated ?? 0,
        inProgress: res.InProgress ?? res.inProgress ?? 0,
        rejected: res.Rejected ?? res.rejected ?? 0
      })),
      catchError(err => {
        console.error('Erreur getRouteStats', err);
        // fallback pour éviter plantage du front
        return of({ validated: 0, inProgress: 0, rejected: 0 } as RouteStats);
      })
    );
  }

  getDistanceParMois(transporteurId: string, year: number): Observable<any[]> {
    const url = `${this.baseUrl}/api/FRoute/DistanceParMoisParTransporteur?transporteurId=${transporteurId}&year=${year}`;
    console.log('URL appelée:', url); // Pour debug
    return this.http.get<any[]>(url);
  }
  

  getMostUsedCategory(month: number, year: number): Observable<MostUsedCategory> {
    const url = `${this.baseUrl}/api/FRoute/MostUsedCarCategory?month=${month}&year=${year}`;
    return this.http.get<MostUsedCategory>(url).pipe(
      catchError(err => {
        console.error('Erreur getMostUsedCategory', err);
        return of({ categorie: 'N/A', count: 0 }); // fallback
      })
    );
  }
}
export interface RouteStats {
  validated: number;
  inProgress: number;
  rejected: number;
}

export interface MostUsedCategory {
  categorie: string;
  count: number;
}
