import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.scss']
})
export class InscriptionComponent {
  registerForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
       role: ['Transporteur']
    }, { validators: this.passwordsMatchValidator });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  passwordsMatchValidator(group: FormGroup): ValidationErrors | null {
    return group.get('password')?.value === group.get('confirmPassword')?.value
      ? null
      : { passwordMismatch: true };
  }

    // Méthode pour évaluer la force du mot de passe
    getPasswordStrength() {
      const password = this.registerForm.get('password')?.value;
      if (!password) return '';
      
      const hasLetters = /[a-zA-Z]/.test(password);
      const hasNumbers = /[0-9]/.test(password);
      const hasSpecialChars = /[^a-zA-Z0-9]/.test(password);
      const length = password.length;
  
      if (length < 6) return 'Faible';
      if (length < 8 || !(hasLetters && hasNumbers)) return 'Moyen';
      if (length >= 8 && hasLetters && hasNumbers && hasSpecialChars) return 'Fort';
      
      return 'Bon';
    }
  
    // Méthode pour obtenir la classe CSS en fonction de la force du mot de passe
    getPasswordStrengthClass() {
      const strength = this.getPasswordStrength();
      switch (strength) {
        case 'Faible': return 'weak';
        case 'Moyen': return 'medium';
        case 'Bon': return 'good';
        case 'Fort': return 'strong';
        default: return '';
      }
    }
  
  onRegister(): void {
    if (this.registerForm.invalid) return;
    console.log('hello registration ',this.registerForm.value);
    
    const { confirmPassword, ...userData } = this.registerForm.value;

    this.authService.register(userData).subscribe({
      next: () => {
        alert('Inscription réussie');
        this.router.navigate(['/auth']);
      },
      error: err => {
        alert('Erreur : ' );
      }
    });
  }
}
