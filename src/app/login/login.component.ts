import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    console.log('Attempting login with username:',this.username);
    console.log('h',this.password)
    this.authService.authenticate(this.username, this.password).subscribe(
  response => {
    console.log('Login successful:', response);
    if (response.includes('Success')) {
      this.router.navigate(['/module']);
    } else {
      alert(response);
    }
  },
  error => {
    console.error('Login failed', error);
    alert('Login failed: ' + error.message);
  }
);
  }
}
