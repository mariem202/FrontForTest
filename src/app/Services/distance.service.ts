import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DistanceService {

  private apiUrl = 'http://localhost:5000/api/Distance'; // Remplace par ton endpoint
    
      constructor(private http: HttpClient) {}
    
      getDistances(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/GetAllDistance`);
      }
  
      addDistance(distance: any): Observable<any> {
      return this.http.post(`${this.apiUrl}`, distance,{ responseType: 'text' });
    }
  //    getDistanceByFiliales(departureId: string, arrivalId: string): Observable<any[]> {
  //   return this.http.get<any[]>(
  //     `${this.apiUrl}/GetDistanceByBranches?originId=${departureId}&destinationId=${arrivalId}`
  //   );
  // }
  getDistanceByFiliales(departureId: string, arrivalId: string): Observable<any> {
  const url = `${this.apiUrl}/GetDistanceByBranches?originId=${departureId}&destinationId=${arrivalId}`;
  return this.http.get<any>(url);
}

}
