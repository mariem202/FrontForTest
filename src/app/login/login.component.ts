import { Component } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  hidePassword = true;

//   username: string = '';
//   password: string = '';

//   constructor(private authService: AuthService, private router: Router) {}

//   login() {
//     console.log('Attempting login with username:',this.username);
//     console.log('h',this.password)
//     this.authService.authenticate(this.username, this.password).subscribe(
//   response => {
//     console.log('Login successful:', response);
//     if (response.includes('Success')) {
//       this.router.navigate(['/module']);
//     } else {
//       alert(response);
//     }
//   },
//   error => {
//     console.error('Login failed', error);
//     alert('Login failed: ' + error.message);
//   }
// );
//   }
showPassword = false;
loginForm: FormGroup;

constructor(private fb: FormBuilder , private authService: AuthService,public dialog: MatDialog,
  private router: Router) {
  this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
}

togglePasswordVisibility(): void {
  this.showPassword = !this.showPassword;
}

onSubmit() {
  if (this.loginForm.invalid) return;
  console.log("login deb")
  this.authService.login(this.loginForm.value).subscribe({
    next: (res: any) => {
      console.log("login")
      localStorage.setItem('token', res.token); // store the token
      this.router.navigate(['/dashboard']); // redirect after login
    },
    error: err => {
      alert('Email ou mot de passe invalide');
    }
  });
}

openAforgetMDP(): void {
  const dialogRef = this.dialog.open(ForgetPasswordComponent, {
    width: '500px',
    maxWidth: '90vw',
    panelClass: 'forget-password-dialog',
    data: null
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      // Traitement après la fermeture du dialogue
      console.log('Mot de passe réinitialisé avec succès');
    }
  });
}
}
