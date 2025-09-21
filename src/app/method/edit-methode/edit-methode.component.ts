import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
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
    private snackBar: MatSnackBar,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
     this.isEditMode = !!data;
    this.ArticleForm = this.fb.group({
      Name: [data?.voiture.name, Validators.required],
      Description: [data?.voiture.description],
    });
  }

 submitArticle() {
    if (this.ArticleForm.invalid) return;

    const voiture = this.ArticleForm.value;

    if (this.isEditMode) {
      console.log("mat",this.data)
      const updatedvoiture = {
        id: this.data.voiture.id,  
      ...this.ArticleForm.value};
  console.log("edit ",updatedvoiture,"mat",this.data.voiture.id);
      this.ArticleService.updateMethod( this.data.voiture.id,updatedvoiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture modifiée avec succès';
          this.snackBar.open(' Methode ajoutée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => this.snackBar.open('❌ Le mot de passe est obligatoire', 'Fermer', {
          duration: 3000,
          panelClass: ['snackbar-error']
        })
      });
    } else {
      this.ArticleService.addMethode(voiture).subscribe({
        next: () => {
          this.successMessage = 'Methode ajoutée avec succès';
          console.log('a ajouter ',voiture)
          this.snackBar.open(' Methode ajoutée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => this.snackBar.open('❌ Probléme d ajout de methode', 'Fermer', {
          duration: 3000,
          panelClass: ['snackbar-error']
        })
      });
    }
  }
  onCancel(): void {
    this.dialogRef.close();
  }
}
