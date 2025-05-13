import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChequeService {

  private apiUrl = 'http://localhost:8080/hello/cheques';

  constructor(private http: HttpClient) { }

  getCheques(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

   verifyCheque(idChq: number): Observable<any> {
    return this.http.put(`${this.apiUrl}?idChq=${idChq}`, null, { responseType: 'text' });
  }
}
