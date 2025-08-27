import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {

   private apiUrl = 'http://localhost:5000/api/Order'; // Remplace par ton endpoint
  
    constructor(private http: HttpClient) {}
  
    getCommandes(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/GetAllOrder`);
    }
  
     // Méthode pour ajouter une catégorie
    addCommande(category: any): Observable<any> {
      return this.http.post(`${this.apiUrl}`, category,{ responseType: 'text' });
    }

    // AffectTransporter(id: number, category: any): Observable<any> {
    //   return this.http.put(`${this.apiUrl}/${id}`, category, { responseType: 'text' });
    // }

    // assignTransporter(orderId: string, vehicleId: string) {
    //   return this.http.put(`${this.apiUrl}/${orderId}/assign-transporter/${vehicleId}`, {responseType: 'text'});
    // }
    assignTransporter(orderId: string, vehicleId: string, options?: any) {
      return this.http.put(`${this.apiUrl}/${orderId}/assign-transporter/${vehicleId}`, null, options);
    }
    
}
