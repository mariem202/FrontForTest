import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ArticleService } from 'src/app/Services/article.service';

@Component({
  selector: 'app-add-article',
  templateUrl: './add-article.component.html',
  styleUrls: ['./add-article.component.scss']
})
export class AddArticleComponent {
   ArticleForm: FormGroup;
   isEditMode = false;
   successMessage = '';
   errorMessage = '';
 constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddArticleComponent>,
    private ArticleService: ArticleService,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
     this.isEditMode = !!data;
    console.log('edot',data)
    this.ArticleForm = this.fb.group({
      Name: [data?.voiture.name, Validators.required],
      Description: [data?.voiture.description, Validators.required],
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
  console.log("edit ",updatedvoiture,"mat",this.data.id);
      this.ArticleService.updateArticle( this.data.voiture.id,updatedvoiture).subscribe({
        next: () => {
          // this.successMessage = 'Article modifiée avec succès';
          this.snackBar.open(' Article modifiée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => (this.errorMessage = 'Erreur lors de la modification')
      });
    } else {
      this.ArticleService.addArticle(voiture).subscribe({
        next: () => {
          this.snackBar.open(' Article ajoutée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => this.snackBar.open('❌ Erreur de modification', 'Fermer', {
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
