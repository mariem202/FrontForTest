import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.scss']
})
export class ForgetPasswordComponent {
  forgetPasswordForm: FormGroup;
  hidePassword = true;
  hideConfirm = true;
  loading = false;

  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<ForgetPasswordComponent>,private authService: AuthService) {
    this.forgetPasswordForm = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      },
      { validators: this.passwordMatchValidator }
    );

     // ⚡ Mettre à jour la validation à chaque changement
     this.forgetPasswordForm.get('password')?.valueChanges.subscribe(() => {
      this.forgetPasswordForm.updateValueAndValidity();
    });
    this.forgetPasswordForm.get('confirmPassword')?.valueChanges.subscribe(() => {
      this.forgetPasswordForm.updateValueAndValidity();
    });
  }

   // Validator pour vérifier que password et confirmPassword correspondent
   passwordMatchValidator(group: FormGroup): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
  }

  // Getter pratique pour le template
  get passwordMismatch(): boolean {
    console.log("etat ",this.forgetPasswordForm.hasError('passwordMismatch'))
    return this.forgetPasswordForm.hasError('passwordMismatch');
  }

  // onSubmit() {
  //   if (this.forgetPasswordForm.valid) {
  //     console.log(this.forgetPasswordForm.value);
  //     this.dialogRef.close(this.forgetPasswordForm.value); // renvoie les données au parent
  //   }
  // }
  onSubmit() {
    if (this.forgetPasswordForm.invalid) return;

    const { email, password } = this.forgetPasswordForm.value;
    this.loading = true;

    this.authService.resetPassword(email, password)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (res) => {
          console.log('Mot de passe réinitialisé', res);
          this.dialogRef.close(true); // ou renvoyer un message de succès
        },
        error: (err) => {
          console.error('Erreur reset password', err);
          // tu peux ajouter un toast/snackbar ici
        }
      });
  }
}
