import { HttpClient } from '@angular/common/http';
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
}
