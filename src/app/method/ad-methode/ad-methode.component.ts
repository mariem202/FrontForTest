import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MethodeService } from 'src/app/Services/methode.service';

@Component({
  selector: 'app-ad-methode',
  templateUrl: './ad-methode.component.html',
  styleUrls: ['./ad-methode.component.scss']
})
export class AdMethodeComponent {
 basicInfoForm: FormGroup;
  availableFields: any[] = [];
  selectedFields: any[] = [];
  isEditMode = false;
   successMessage = '';
   errorMessage = '';
fieldsForm :FormGroup;
  constructor(
    private fb: FormBuilder,
    private paymentMethodService: MethodeService,
    private paymentFieldService: MethodeService,
    public dialogRef: MatDialogRef<AdMethodeComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.basicInfoForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });

    this.fieldsForm = this.fb.group({
      selectedFields: [[]] // Validation obligatoire
    });
  }

  ngOnInit(): void {
    this.loadAvailableFields();
  }

  loadAvailableFields(): void {
    this.paymentFieldService.getArticles().subscribe(fields => {
      this.availableFields = fields;
    });
  }

  getTypeDisplay(fieldType: string): string {
    const typeMap: {[key: string]: string} = {
      'int': 'Entier',
      'string': 'Texte',
      'decimal': 'Décimal',
      'boolean': 'Booléen',
      'date': 'Date'
    };
    return typeMap[fieldType] || fieldType;
  }

  onFieldsSelectionChange(selected: any[]): void {
    this.selectedFields = selected.map(option => option.value);
    this.fieldsForm.patchValue({
      selectedFields: this.selectedFields
    });
  }

  removeField(field: any): void {
    this.selectedFields = this.selectedFields.filter(f => f.id !== field.id);
    this.fieldsForm.patchValue({
      selectedFields: this.selectedFields
    });
  }

  
  // onFieldsSelectionChange(selected: any[]): void {
  //   this.selectedFields = selected;
  // }

  // removeField(field: any): void {
  //   this.selectedFields = this.selectedFields.filter(f => f.id !== field.id);
  // }

  // drop(event: CdkDragDrop<any[]>): void {
  //   moveItemInArray(this.selectedFields, event.previousIndex, event.currentIndex);
  // }
// payment-method-wizard.component.ts
saveMethod() {
  // Valider les deux formulaires
  if (this.basicInfoForm.invalid || this.selectedFields.length === 0) {
    return;
  }

  const methodData = {
    ...this.basicInfoForm.value,
    paymentMethodFields: this.selectedFields.map((field, index) => ({
      paymentFieldId: field.id,
      order: index + 1
    }))
  };
 console.log("method",methodData)
  if (this.isEditMode) {
    // Mode édition
    const updatedMethod = {
      ...methodData,
       // À passer en input si mode édition
    };

    this.paymentMethodService.updatefild(this.data.id,updatedMethod).subscribe({
      next: () => {
        this.successMessage = 'Méthode modifiée avec succès';
       // this.dialogRef.close(true);
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la modification';
      }
    });
  } else {
    // Mode création
    this.paymentMethodService.addMethode(methodData).subscribe({
      next: () => {
        this.successMessage = 'Méthode ajoutée avec succès';
        //this.dialogRef.close(true);
      },
      error: () => {
        this.errorMessage = 'Erreur lors de l\'ajout';
      }
    });
  }
}
}
