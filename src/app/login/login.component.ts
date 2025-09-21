import { Component } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { MatSnackBar } from '@angular/material/snack-bar';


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

constructor(private fb: FormBuilder , private authService: AuthService,public dialog: MatDialog,     private snackBar: MatSnackBar,

  private router: Router , private route: ActivatedRoute)    
  {
  this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
}

ngOnInit(): void {
  if (this.authService.isAuthenticated()) {
    this.router.navigate(['/dashboard']);
  }
}

togglePasswordVisibility(): void {
  this.showPassword = !this.showPassword;
}

onSubmit() {
  this.markFormGroupTouched(this.loginForm);

    if (this.loginForm.invalid) {
      this.showFormErrors();
      return;
    }
  console.log("login deb")
  this.authService.login(this.loginForm.value).subscribe({
    next: (res: any) => {
      console.log("login")
      localStorage.setItem('token', res.token); // store the token
      //this.router.navigate(['/dashboard']); // redirect after login
      this.snackBar.open('✅ Bienvenue, connexion réussie', 'Fermer', {
        duration: 3000,
        panelClass: ['snackbar-success']
      });
      const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
      this.router.navigate([returnUrl]);
    },
    error: err => {
      this.snackBar.open('❌ Vérifiez votre email ou mot de passe', 'Fermer', {
        duration: 3000,
        panelClass: ['snackbar-error']
      });
    }
  });
}

private markFormGroupTouched(formGroup: FormGroup): void {
  Object.keys(formGroup.controls).forEach(key => {
    const control = formGroup.get(key);
    if (control instanceof FormGroup) {
      this.markFormGroupTouched(control);
    } else {
      control?.markAsTouched();
    }
  });
}

// Afficher un message d'erreur général si le formulaire est invalide
private showFormErrors(): void {
  if (this.loginForm.get('email')?.hasError('required')) {
    this.snackBar.open('❌ L\'email est obligatoire', 'Fermer', {
      duration: 3000,
      panelClass: ['snackbar-error']
    });
  } else if (this.loginForm.get('password')?.hasError('required')) {
    this.snackBar.open('❌ Le mot de passe est obligatoire', 'Fermer', {
      duration: 3000,
      panelClass: ['snackbar-error']
    });
  }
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
