import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

private api = 'http://localhost:5000/api/Role';

        constructor(private http: HttpClient) {}
      
        getRoles(): Observable<any[]> {
          return this.http.get<any[]>(`${this.api}/GetAllRole`);
        }
        addRole(role: any): Observable<any> {
        return this.http.post(`${this.api}`, role,{ responseType: 'text' });
      }
      updateUserRole(id: number, Voiture: any): Observable<any> {
      return this.http.put(`${this.api}/update/${id}`, Voiture, { responseType: 'text' });
    }

    deleteRole(id: string): Observable<any> {
      return this.http.delete(`${this.api}/Delete/${id}`, { 
       
        responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
      }).pipe(
        catchError((error) => {
          console.error('Erreur lors de la suppression:', error);
          return throwError(() => new Error('Erreur lors de la suppression'));
        })
      );
    }
  
  }
