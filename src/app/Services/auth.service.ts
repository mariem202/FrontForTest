import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {jwtDecode} from 'jwt-decode';

interface JwtPayload {
  sub: string;    // Id de l'utilisateur
  name: string;   // Nom
  role: string;   // Rôle
  email: string;  // Email
  exp: number;    // Expiration du token
  [key: string]: any;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:5000/api/auth'; // adapte au besoin

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials);
  }

  register(data: any): Observable<any> {
    return this.http.post('http://localhost:5000/api/auth', data);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUser(): JwtPayload | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      return jwtDecode<JwtPayload>(token);
    } catch {
      return null;
    }
  }

  getRole(): string | null {
    const user = this.getUser();
    // console.log("user connected",user)
    return user ? user.role : null; // simple, pas de URI compliquée
  }
 

  

  logout(): void {
    localStorage.clear();
  }
}
