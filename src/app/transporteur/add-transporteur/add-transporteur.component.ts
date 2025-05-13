import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { User8serviceService } from 'src/app/Services/user8service.service';

@Component({
  selector: 'app-add-transporteur',
  templateUrl: './add-transporteur.component.html',
  styleUrls: ['./add-transporteur.component.scss']
})
export class AddTransporteurComponent {
transporteurForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private transporteurService: User8serviceService,
    public dialogRef: MatDialogRef<AddTransporteurComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.transporteurForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
     telephone: ['', [
    Validators.required,
    Validators.pattern(/^[0-9]{8}$/), // Exactement 8 chiffres
    Validators.minLength(8),
    Validators.maxLength(8)
  ]]
    });
  }

  onSubmit(): void {
    if (this.transporteurForm.invalid) return;
   
      this.transporteurService.addTransporteur(this.transporteurForm.value)
        .subscribe({
          next: () =>{ console.log('Filiale ajoutée avec succès !');this.dialogRef.close(true)},
          error: (err) => console.error(err)
        });
        this.dialogRef.close(this.transporteurForm.value);
    }
  }


