import { Component, Inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RoleService } from 'src/app/Services/role.service';
import { User8serviceService } from 'src/app/Services/user8service.service';

@Component({
  selector: 'app-add-transporteur',
  templateUrl: './add-transporteur.component.html',
  styleUrls: ['./add-transporteur.component.scss']
})
export class AddTransporteurComponent {
transporteurForm: FormGroup;
roles : any[] = [];
hidePassword = true;
hideConfirm = true;



  constructor(
    private fb: FormBuilder,
    private transporteurService: User8serviceService,
    private roleService: RoleService,
    public dialogRef: MatDialogRef<AddTransporteurComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.transporteurForm = this.fb.group(
      {
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
        role: ['', Validators.required],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required]
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(form: AbstractControl) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  ngOnInit(): void {
    this.loadRoles()
    
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe(roles => {
      this.roles = roles.map(role => ({
        ...role,
      }));
      console.log("les roles",this.roles)
    });
    console.log('les roles : ', this.roles)
    
    }

    onSubmit(): void {
      if (this.transporteurForm.invalid) return;
    
      const formValue = this.transporteurForm.value;
    
      const newUser = {
        name: formValue.name?.trim(),
        email: formValue.email?.trim(),
        telephone: Number(formValue.telephone), // ⚠️ cast en number
        password: formValue.password,
        roleId: formValue.role // ⚠️ doit être un GUID string valide
      };
    
      console.log('Payload envoyé au backend:', newUser);
    
      this.transporteurService.addTransporteur(newUser).subscribe({
        next: () => {
          console.log('Utilisateur ajouté avec succès !');
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error('Erreur backend:', err);
        }
      });
    }
    
    
  }


