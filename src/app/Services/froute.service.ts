import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FRouteService {

 private api= 'http://localhost:5000/api/FRoute';

        constructor(private http: HttpClient) {}
      
        getFroutes(): Observable<any[]> {
          return this.http.get<any[]>(`${this.api}/GetAllFeuilleRoute`);
        }
        addFRoute(Voiture: any): Observable<any> {
        return this.http.post(`${this.api}/Create`, Voiture,{ responseType: 'text' });
      }

      validateFeuilleRoute(id: string): Observable<any> {
        return this.http.put(`${this.api}/Validate/${id}` ,null, { responseType: 'text' });
      }
    
      // rejectFeuilleRoute(id: string, comment: string): Observable<any> {
      //   return this.http.put(`${this.api}/Reject/${id}`, { comment });
      // }

      // rejectFeuilleRoute(id: string, commentaire: string): Observable<any> {
      //   return this.http.put(
      //     `${this.api}/Reject/${id}`,
      //     JSON.stringify(commentaire), // Envoie directement le string
      //     {
      //       headers: new HttpHeaders({
      //         'Content-Type': 'application/json'
      //       })
      //     },{ responseType: 'text' }
      //   );
      // }

      rejectFeuilleRoute(id: string, commentaire: string): Observable<string> {
        return this.http.put(
          `${this.api}/Reject/${id}`,
          JSON.stringify(commentaire),
          {
            headers: new HttpHeaders({
              'Content-Type': 'application/json'
            }),
            responseType: 'text' // Important: spécifier que la réponse est du texte
          }
        );
      }

      // enregistrerFacturePDF(formData: FormData): Observable<any> {
      //   return this.http.post(`${this.api}/EnregistrerFacture`, formData);
      // }

      // enregistrerFacturePDF(feuilleId: number, pdfBlob: Blob, numeroFacture: string): Observable<any> {
      //   const formData = new FormData();
      //   formData.append('file', pdfBlob, `facture_${numeroFacture}.pdf`);
      //   formData.append('numeroFacture', numeroFacture);
      //    console.log("formData ",formData)
      //   return this.http.put(`${this.api}/EnregistrerFacture/${feuilleId}`, formData);
      // }

      enregistrerFacturePDF(feuilleId: number, pdfBlob: Blob, numeroFacture: string): Observable<any> {
        const formData = new FormData();
        formData.append('file', pdfBlob, `facture_${numeroFacture}.pdf`);
        formData.append('numeroFacture', numeroFacture);
        
        console.log("Envoi de la facture pour la feuille ID:", feuilleId);
        return this.http.put(`${this.api}/EnregistrerFacture/${feuilleId}`, formData);
      }
}
