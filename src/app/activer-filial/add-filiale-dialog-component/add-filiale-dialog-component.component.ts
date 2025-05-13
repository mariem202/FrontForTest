import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FilialesService } from '../../Services/filiales.service';


@Component({
  selector: 'app-add-filiale-dialog-component',
  templateUrl: './add-filiale-dialog-component.component.html',
  styleUrls: ['./add-filiale-dialog-component.component.scss']
})
export class AddFilialeDialogComponentComponent {
   filialeForm: FormGroup;
  selectedFile: File | null = null;
 constructor(
    private fb: FormBuilder,
    private filialeService: FilialesService,
    public dialogRef: MatDialogRef<AddFilialeDialogComponentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.filialeForm = this.fb.group({
      filialName: ['', Validators.required],
      entityCode: ['', Validators.required],
      poleName: ['', Validators.required]
    });
  }

  // onFileSelected(event: any): void {
  //   this.selectedFile = event.target.files[0];
  // }
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  // onSubmit(): void {
  //   if (this.filialeForm.valid) {
  //     const formData = new FormData();
  //     formData.append('FilialName', this.filialeForm.value.FilialName);
  //     formData.append('entityCode', this.filialeForm.value.entityCode);
  //     if (this.selectedFile) {
  //       formData.append('logo', this.selectedFile);
  //     }

  //     this.dialogRef.close(formData);
  //   }
  // }

  onSubmit(): void {
    if (this.filialeForm.valid) {
      const formData = new FormData();
      formData.append('FilialName', this.filialeForm.value.FilialName);
      formData.append('entityCode', this.filialeForm.value.entityCode);
      formData.append('poleName', this.filialeForm.value.poleName); // Ajouté

      console.log(this.filialeForm.value);
      if (this.selectedFile) {
        formData.append('logo', this.selectedFile);
      }

      // Envoie les données au backend via le service
      this.filialeService.ajouterFiliale(this.filialeForm.value).subscribe({
        next: () => {
          console.log('Filiale ajoutée avec succès !');
          this.dialogRef.close(true); // Fermer la boîte de dialogue et rafraîchir la liste
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de la filiale:', error);
        }
      });
    }
  }
  onCancel(): void {
    this.dialogRef.close();
  }

}
