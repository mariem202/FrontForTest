import { Component } from '@angular/core';
import { AuthService } from '../Services/auth.service';

@Component({
  selector: 'app-access-denied',
  templateUrl: './access-denied.component.html',
  styleUrls: ['./access-denied.component.scss'],
})


export class AccessDeniedComponent {
  constructor(private authService: AuthService) {}

  goBack(): void {
    window.history.back();
  }
}
