import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private apiUrl = 'http://localhost:5000/api/Article'; // Remplace par ton endpoint
    
      constructor(private http: HttpClient) {}
    
      getArticles(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/GetAllAtricle`);
      }
      addArticle(Voiture: any): Observable<any> {
      return this.http.post(`${this.apiUrl}`, Voiture,{ responseType: 'text' });
    }
    updateArticle(id: number, Voiture: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, Voiture, { responseType: 'text' });
  }
  
  deleteArticles(id: string): Observable<any> {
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
