import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class User8serviceService {

  
   private apiUrl = 'http://localhost:5001/api/User'; 
    private api = 'http://localhost:5000/api/Transorteur';
      constructor(private http: HttpClient) {}
    
      getusers(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}`);
      }

       getlocalusers(): Observable<any[]> {
        return this.http.get<any[]>(`${this.api}/GetAllTransorteurs`);
      }
      addTransporteur(transporteur: any): Observable<any> {
    return this.http.post(`${this.api}/Add-with-role`, transporteur,{ responseType: 'text' });
  }

  ActiverUser(transporteur: any): Observable<any> {
    return this.http.post(`${this.api}/activate-with-role`, transporteur,{ responseType: 'text' });
  }
  DesactifUser(SaisieCommentId: string): Observable<any> {
    return this.http.delete(`${this.api}/Delete?SaisieCommentId=${SaisieCommentId}`, { 
     
      responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
    }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la suppression:', error);
        return throwError(() => new Error('Erreur lors de la suppression'));
      })
    );
  }

  changeUserRole(id: number, role: any): Observable<any> {
    return this.http.put<any>(`${this.api}/${id}/change-role`, { role });
  }
}
