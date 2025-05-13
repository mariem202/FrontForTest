import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MethodeService } from 'src/app/Services/methode.service';

@Component({
  selector: 'app-edit-methode',
  templateUrl: './edit-methode.component.html',
  styleUrls: ['./edit-methode.component.scss']
})
export class EditMethodeComponent {
 ArticleForm: FormGroup;
   isEditMode = false;
   successMessage = '';
   errorMessage = '';
 constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EditMethodeComponent>,
    private ArticleService: MethodeService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
     this.isEditMode = !!data;
    this.ArticleForm = this.fb.group({
      Name: ['', Validators.required],
      Description: [''],
    });
  }

 submitArticle() {
    if (this.ArticleForm.invalid) return;

    const voiture = this.ArticleForm.value;

    if (this.isEditMode) {
      console.log("mat",this.data)
      const updatedvoiture = {
      ...this.ArticleForm.value};
  console.log("edit ",updatedvoiture,"mat",this.data.matricule);
      this.ArticleService.updatefild( this.data.voiture.matricule,updatedvoiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture modifiée avec succès';
          this.dialogRef.close(true);
        },
        error: () => (this.errorMessage = 'Erreur lors de la modification')
      });
    } else {
      this.ArticleService.addMethode(voiture).subscribe({
        next: () => {
          this.successMessage = 'Methode ajoutée avec succès';
          this.dialogRef.close(true);
        },
        error: () => (this.errorMessage = 'Erreur lors de l\'ajout')
      });
    }
  }
  onCancel(): void {
    this.dialogRef.close();
  }
}
