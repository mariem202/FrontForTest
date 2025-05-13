import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private apiUrl = 'http://localhost:3000/user'; // Votre URL d'API

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
   activateUser(id: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/activate/${id}`, {});
  }

  deactivateUser(id: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/deactivate/${id}`, {});
  }
}
