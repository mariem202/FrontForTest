import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: []
})
export class AppHeaderComponent {
  constructor(private router: Router) {}

  logout() {
    // Supprimer le token du localStorage
    localStorage.removeItem('token');
    localStorage.clear()

    // Rediriger vers la page de login
    this.router.navigate(['/login']);
  }
}
