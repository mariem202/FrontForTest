import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FilialesService {

  
  private apiUrl = 'http://localhost:5002/api/Filial'; 
  private apiLocal = 'http://localhost:5000/api/Filial'; 
  
    constructor(private http: HttpClient) {}
  
    getFiliales(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiUrl}`);
    }
    getFilialeslocal(): Observable<any[]> {
      return this.http.get<any[]>(`${this.apiLocal}/GetAllFilialLocal`);
    }
  //   ajouterFiliale(formData: FormData): Observable<any> {
  //   return this.http.post(`${this.apiLocal}`, formData);
  // }
  ajouterFiliale(fil: any): Observable<any> {
    return this.http.post(`${this.apiLocal}`, fil,{ responseType: 'text' });
  }
  DesactifFiliale(id: string): Observable<any> {
      return this.http.delete(`${this.apiLocal}/Delete/${id}`, { 
       
        responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
      }).pipe(
        catchError((error) => {
          console.error('Erreur lors de la suppression:', error);
          return throwError(() => new Error('Erreur lors de la suppression'));
        })
      );
    }
}
