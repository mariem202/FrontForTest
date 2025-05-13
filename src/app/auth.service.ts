import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/hello/login'; // Changez cette URL si nécessaire

  constructor(private http: HttpClient) { }

  authenticate(username: string, password: string): Observable<any> {
    const params = new HttpParams()
      .set('username', username)
      .set('password', password);
      console.log("url",this.baseUrl)
 // Construction de l'URL avec les paramètres
    const urlWithParams = `${this.baseUrl}?${params.toString()}`;
console.log("url",urlWithParams)
    // Envoi de la requête GET avec l'URL construit
    return this.http.post(urlWithParams, null, { responseType: 'text' });
    // return this.http.post(this.loginUrl,  { params }, { responseType: 'text' });
  }
  
}
