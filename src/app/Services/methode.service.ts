import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MethodeService {

  private apiUrlFilds = 'http://localhost:5000/api/PaymentField'; 
  private apiUrlMeth = 'http://localhost:5000/api/PaymentMethod';
  private apiUrlMethfilds = 'http://localhost:5000/api/PaymentMethodField';
private apiUrlMethVs = 'http://localhost:5000/api/VoitureMethod';

        constructor(private http: HttpClient) {}
      
        getArticles(): Observable<any[]> {
          return this.http.get<any[]>(`${this.apiUrlFilds}/GetAllFilds`);
        }
        addArticle(Voiture: any): Observable<any> {
        return this.http.post(`${this.apiUrlFilds}`, Voiture,{ responseType: 'text' });
      }
      updatefild(id: number, Voiture: any): Observable<any> {
      return this.http.put(`${this.apiUrlFilds}/update/${id}`, Voiture, { responseType: 'text' });
    }

    updateMethod(id: number, Voiture: any): Observable<any> {
      return this.http.put(`${this.apiUrlMeth}/${id}`, Voiture, { responseType: 'text' });
    }

    getFieldsByMethod(methodId: string): Observable<any> {
      return this.http.get<any[]>(`${this.apiUrlMethfilds}/ByMethod/${methodId}`);
    }

     getMethodByVoiture(VoitureId: string): Observable<any> {
      return this.http.get<any[]>(`${this.apiUrlMethVs}/ByMethod/${VoitureId}`);
    }

    AffecterMethode(Voiture: any): Observable<any> {
        return this.http.post(`${this.apiUrlMethVs}`, Voiture,{ responseType: 'text' });
      }
    
    deletefilds(id: string): Observable<any> {
      return this.http.delete(`${this.apiUrlFilds}/Delete/${id}`, { 
        responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
      }).pipe(
        catchError((error) => {
          console.error('Erreur lors de la suppression:', error);
          return throwError(() => new Error('Erreur lors de la suppression'));
        })
      );
    }

    deleteMethode(id: string): Observable<any> {
      return this.http.delete(`${this.apiUrlMeth}/Delete?SaisieCommentId=${id}`, { 
        responseType: 'text'  // Permet d'accepter une réponse texte au lieu d'un objet vide
      }).pipe(
        catchError((error) => {
          console.error('Erreur lors de la suppression:', error);
          return throwError(() => new Error('Erreur lors de la suppression'));
        })
      );
    }

    getMethodes(): Observable<any[]> {
          return this.http.get<any[]>(`${this.apiUrlMeth}/GetAllMethode`);
        }
        addMethode(Voiture: any): Observable<any> {
        return this.http.post(`${this.apiUrlMeth}`, Voiture,{ responseType: 'text' });
      }

      addPaymentMethodFields(fields: any) {
  return this.http.post(`${this.apiUrlMethfilds}`, fields,{ responseType: 'text' });
}
}
