import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MessageService } from 'primeng/api';
import { CategoriesService } from 'src/app/Services/categories.service';
import { User8serviceService } from 'src/app/Services/user8service.service';
import { VoitureServiceService } from 'src/app/Services/voiture-service.service';

@Component({
  selector: 'app-add-editvoiture',
  templateUrl: './add-editvoiture.component.html',
  styleUrls: ['./add-editvoiture.component.scss']
})
export class AddEditvoitureComponent {
 voitureForm: FormGroup;
  categories: any[] = [];
  transporteurs: any[] = [];
  isEditMode = false;

  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
     private snackBar: MatSnackBar,
     private messageService: MessageService,
    private voitureService: VoitureServiceService,
    private categorieService: CategoriesService,
    private transporteurService: User8serviceService,
    private dialogRef: MatDialogRef<AddEditvoitureComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any // pour edit mode
  ) {
    // this.isEditMode = !!data?.voiture;
     this.isEditMode = !!data;
    this.voitureForm = this.fb.group({
      marque: [data?.voiture?.marque || '', Validators.required],
      modele: [data?.voiture?.modele || '', Validators.required],
      transporteurId: [data?.voiture?.transporteurId || '', Validators.required],
      categorieId: [data?.voiture?.categorieId || '', Validators.required],
      typeMatricule: ['', Validators.required],
    matriculeCar: [data?.voiture?.matriculeCar, Validators.required],
    disponible:true
    });
  }
  matriculePlaceholder = 'Ex: 123 Tunis 456';

  onTypeChange(): void {
  const type = this.voitureForm.get('typeMatricule')?.value;
  const matriculeCtrl = this.voitureForm.get('matriculeCar');

  // Réinitialiser les validateurs
  matriculeCtrl?.clearValidators();

  // Appliquer la validation et placeholder en fonction du type
  switch (type) {
    case 'TN':
      this.matriculePlaceholder = 'Ex: 123 تونس 456';
      matriculeCtrl?.setValidators([Validators.pattern(/^\d{1,4}\s*(TUNIS|تونس)\s*\d{1,4}$/)]);
      break;
    case 'RS':
      this.matriculePlaceholder = 'Ex: RS 12345';
      matriculeCtrl?.setValidators([Validators.pattern(/^RS\s\d{1,5}$/)]);
      break;
    case 'CD':
      this.matriculePlaceholder = 'Ex: CD 123 456';
      matriculeCtrl?.setValidators([Validators.pattern(/^CD\s\d{3}\s\d{3}$/)]);
      break;
    case 'ADMIN':
      this.matriculePlaceholder = 'Ex: 123456';
      matriculeCtrl?.setValidators([Validators.pattern(/^\d{6}$/)]);
      break;
    case 'MILITAIRE':
      this.matriculePlaceholder = 'Ex: 654321';
      matriculeCtrl?.setValidators([Validators.pattern(/^\d{6}$/)]);
      break;
    default:
      this.matriculePlaceholder = '';
  }

  matriculeCtrl?.updateValueAndValidity();
}


  ngOnInit(): void {
    this.loadTransporteurs();
 
    this.loadCategories();
  }

  loadTransporteurs() {
  this.transporteurService.getlocalusers().subscribe({
    next: res => {
      console.log('Transporteurs chargés :', res); // 👈 Ajoute ça pour voir la réponse
      this.transporteurs = res;
    },
    error: () => (this.errorMessage = 'Erreur lors du chargement des transporteurs')
  });
}


  loadCategories() {
    this.categorieService.getCategories().subscribe({
      next: res => (this.categories = res),
      error: () => (this.errorMessage = 'Erreur lors du chargement des catégories')
    });
  }

  submitVoiture() {
    if (this.voitureForm.invalid) return;

    const voiture = this.voitureForm.value;
     const VoitureData = {
     // nameMethode: this.methods.find(m => m.id === formValue.methodId)?.name,
      marque: voiture.marque,
      articleId: voiture.modele,
      transporteurId: voiture.transporteurId,
      categorieId: voiture.categorieId,
      matriculeCar: voiture.matriculeCar
    };

    if (this.isEditMode) {
      console.log("mat",this.data)
      const updatedvoiture = {
      matricule: this.data.voiture.matricule,  
      ...this.voitureForm.value};
  console.log("edit ",updatedvoiture,"mat",this.data.matricule);
      this.voitureService.updateVoiture( this.data.voiture.matricule,updatedvoiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture modifiée avec succès';
          //  this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Voiture modifiée avec succès', life: 10000 });
          // this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'You have accepted' });


      this.snackBar.open('✅ Voiture modifiée avec succès', 'Fermer', {
        duration: 3000,
        panelClass: ['snackbar-success']
      });
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBar.open('❌ Erreur lors de l\'affectation', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-error']
          });        }
      });
    } else {
      this.voitureService.addVoiture(voiture).subscribe({
        next: () => {
          this.successMessage = 'Voiture ajoutée avec succès';
          this.snackBar.open('✅ Voiture ajoutée avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.dialogRef.close(true);
        },
        error: () => (this.snackBar.open('❌ Erreur lors de l\'ajout', 'Fermer', {
          duration: 3000,
          panelClass: ['snackbar-error']
        }))

      });
    }
  }
}

