import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EffetService {

  private apiUrl = 'http://localhost:8080/hello/uploadEffet';

  constructor(private http: HttpClient) { }

  getCheques(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
