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
  private api = 'http://localhost:5000/api/Transorteur';

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const decoded: any = jwtDecode(token);
      return decoded.exp > Date.now() / 1000;
    } catch {
      return false;
    }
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
    // console.log("user connected role",user)
    return user ? user.role : null; // simple, pas de URI compliquée
  }

    getUserInformation(id: string): Observable<any[]> {
      return this.http.get<any>(`${this.apiUrl}/GetByid?id=${id}`);
    }
    resetPassword(email: string, newPassword: string): Observable<any> {
      const body = { email, newPassword };
      return this.http.post(`${this.apiUrl}/reset-password`, body);
    }

    updateUser(id: string, userData: any): Observable<any> {
      return this.http.put(`${this.api}/${id}`, userData, { responseType: 'text' });
    }

    

  

  logout(): void {
    localStorage.clear();
  }
}
