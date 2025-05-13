import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TarifService {

  private apiUrl = 'http://localhost:5000/api/PaymentRule'; 

  
  
          constructor(private http: HttpClient) {}
        
          getAllTarifs(): Observable<any[]> {
            return this.http.get<any[]>(`${this.apiUrl}/GetAllTarifs`);
          }

          getAllTarifsParmethode(MethodeId: string, distance: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/tarifParMethide?MethodeId=${MethodeId}&distance=${distance}`);
}

          addTarif(Rule: any): Observable<any> {
          return this.http.post(`${this.apiUrl}`, Rule,{ responseType: 'text' });
        }
        updateTarif(id: number, Voiture: any): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, Voiture, { responseType: 'text' });
      }
}
