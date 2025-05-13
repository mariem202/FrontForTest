import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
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
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
     this.isEditMode = !!data;
    this.ArticleForm = this.fb.group({
      Name: ['', Validators.required],
      Description: ['', Validators.required],
    });
  }

 submitArticle() {
    if (this.ArticleForm.invalid) return;

    const voiture = this.ArticleForm.value;

    if (this.isEditMode) {
      console.log("mat",this.data)
      const updatedvoiture = {
      matricule: this.data.voiture.matricule,  
      ...this.ArticleForm.value};
  console.log("edit ",updatedvoiture,"mat",this.data.matricule);
      this.ArticleService.updateArticle( this.data.voiture.matricule,updatedvoiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture modifiée avec succès';
          this.dialogRef.close(true);
        },
        error: () => (this.errorMessage = 'Erreur lors de la modification')
      });
    } else {
      this.ArticleService.addArticle(voiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture ajoutée avec succès';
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
