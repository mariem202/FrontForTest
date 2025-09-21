import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VoitureServiceService {

  private apiUrl = 'http://localhost:5000/api/Voiture'; // Remplace par ton endpoint
  
    constructor(private http: HttpClient) {}
  
    getVoitures(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/GetAllVoitures`);
    }
    getVoituresDispoParCategorie(categorieId: string): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/voitures-disponibles/${categorieId}`);
    }

    getVoituresDispo(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/voitures-disponibles`);
    }

    affecterVoiture(matricule: string): Observable<any> {
      return this.http.put(`${this.apiUrl}/affecter/${matricule}`,{}, { responseType: 'text' });
    }
  
    // ✅ Libérer une voiture (Disponible = true)
    libererVoiture(matricule: string): Observable<any> {
      return this.http.put(`${this.apiUrl}/liberer/${matricule}`, {},{ responseType: 'text' });
    }

    getVoituresParTransporter(transporterId: string): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}/GetVoitureParTranspoteur/${transporterId}`);
    }

    addVoiture(Voiture: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, Voiture,{ responseType: 'text' });
  }
  updateVoiture(id: number, Voiture: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}`, Voiture, { responseType: 'text' });
}

deleteCategory(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/Delete/${id}`, { 
   
    responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
  }).pipe(
    catchError((error) => {
      console.error('Erreur lors de la suppression:', error);
      return throwError(() => new Error('Erreur lors de la suppression'));
    })
  );
}
}
