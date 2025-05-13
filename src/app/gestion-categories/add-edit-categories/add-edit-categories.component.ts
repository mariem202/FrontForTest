import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { CategoriesService } from 'src/app/Services/categories.service';

@Component({
  selector: 'app-add-edit-categories',
  templateUrl: './add-edit-categories.component.html',
  styleUrls: ['./add-edit-categories.component.scss']
})
export class AddEditCategoriesComponent {
  successMessage: string | null = null;
errorMessage: string | null = null;
  isEditMode: boolean = false;
  CategorieForm: FormGroup;
 constructor(
    public dialogRef: MatDialogRef<AddEditCategoriesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private messageService: MessageService,
    private categoriesService: CategoriesService // Injection du service

  ) {
    this.isEditMode = !!data; // Si data existe, on est en mode édition

    this.CategorieForm = this.fb.group({
      nom: [data ? data.nom : '', Validators.required],
      description: [data ? data.description : '', Validators.required]
    });
  }
   submitCategory() {
    if (this.CategorieForm.valid) {
      // this.categoriesService.addCategory(this.CategorieForm.value).subscribe({
      //   next: (response) => {
      //     console.log('Catégorie ajoutée avec succès !', response);
      //     this.dialogRef.close(true); // Ferme le dialog après succès
      //     this.successMessage = 'Catégorie ajoutée avec succès !';
      //     this.errorMessage = null;
      //     console.log(this.CategorieForm.value)
      //   },
      //   error: (error) => {
      //     console.error('Erreur lors de l\'ajout de la catégorie', error);
      //     this.successMessage = null;
      //     this.errorMessage = 'Erreur lors de l\'ajout de la catégorie !';
      //     console.log(this.CategorieForm.value)
      //   }
      // });
    if (this.isEditMode) {
        // Mode édition
         const updatedCategory = {
          id: this.data.id,  
          ...this.CategorieForm.value
  };
        console.log("edit ",updatedCategory);
        this.categoriesService.updateCategory(this.data.id, updatedCategory).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Catégorie mise à jour !' });
            console.log("closing dialog");
            this.dialogRef.close(true); // retourne bien true
           
            
          },
          error: () => {
            console.log("edit error")
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Échec de la mise à jour' });
          }
        });
      } else {
        // Mode ajout
        this.categoriesService.addCategory(this.CategorieForm.value).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Catégorie ajoutée !' });
            this.dialogRef.close(true);
          },
          error: () => {
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Échec de l\'ajout' });
          }
        });
      }
    }


}

}
