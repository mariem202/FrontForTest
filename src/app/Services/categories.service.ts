import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  private apiUrl = 'http://localhost:5000/api/Categories'; // Remplace par ton endpoint

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/GetAllCategories`);
  }

   // Méthode pour ajouter une catégorie
  addCategory(category: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, category,{ responseType: 'text' });
  }
// deleteCategory(id: string): Observable<void> {
//     return this.http.delete<void>(`${this.apiUrl}/Delete`, { params: { SaisieCommentId: id } })
//       .pipe(
//         catchError((error) => {
//           console.error('Erreur lors de la suppression:', error);
//           return throwError('Erreur lors de la suppression');  // On renvoie une erreur spécifique ici
//         })
//       );
//   }
deleteCategory(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/Delete`, { 
    params: { SaisieCommentId: id }, 
    responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
  }).pipe(
    catchError((error) => {
      console.error('Erreur lors de la suppression:', error);
      return throwError(() => new Error('Erreur lors de la suppression'));
    })
  );
}


updateCategory(id: number, category: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}`, category, { responseType: 'text' });
}


}
