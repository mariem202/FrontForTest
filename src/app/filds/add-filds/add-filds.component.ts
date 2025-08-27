import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MethodeService } from 'src/app/Services/methode.service';

@Component({
  selector: 'app-add-filds',
  templateUrl: './add-filds.component.html',
  styleUrls: ['./add-filds.component.scss']
})
export class AddFildsComponent {
fieldForm: FormGroup;
 isEditMode = false;
   successMessage = '';
   errorMessage = '';
  fieldTypes = [
    { value: 'string', display: 'Texte' },
    { value: 'int', display: 'Nombre entier' },
    { value: 'float', display: 'Nombre décimal' },
    { value: 'boolean', display: 'Booléen' },
    { value: 'date', display: 'Date' }
  ];

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddFildsComponent>,
    private Fildservice: MethodeService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.isEditMode = !!data;
    console.log('edot',data)
    this.fieldForm = this.fb.group({
      fieldName: [data?.voiture.fieldName, Validators.required],
      fieldType: [data?.voiture.fieldType, Validators.required],
     
    });
  }

  

  getInputType(): string {
    const type = this.fieldForm.get('fieldType')?.value;
    switch(type) {
      case 'int':
      case 'float':
        return 'number';
      case 'date':
        return 'date';
      default:
        return 'text';
    }
  }


  submitField() {
    if (this.fieldForm.invalid) return;

    const filds = this.fieldForm.value;
    console.log("edit",this.isEditMode)
    if (this.isEditMode) {
      console.log("mat",this.data)
      const updatedvoiture = {
        id: this.data.voiture.id, 
      ...this.fieldForm.value};
      console.log("edit ",filds);
      this.Fildservice.updatefild( this.data.voiture.id,updatedvoiture).subscribe({
        next: () => {
          this.successMessage = 'fild modifiée avec succès';
          this.snackBar.open('✅ Voiture modifiée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => {this.snackBar.open('❌ Erreur lors de l\'affectation', 'Fermer', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });}
      });
    } else {
      this.Fildservice.addArticle(filds).subscribe({
        next: () => {
          console.log("Filds ",filds)
          this.snackBar.open('✅ Voitureajoutée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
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
