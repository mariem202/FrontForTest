import { Component } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DemoMaterialModule } from '../demo-material-module';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-cheque',
  imports: [DemoMaterialModule, MatSnackBarModule, FormsModule, MatButtonModule, MatFormFieldModule,CommonModule],
  standalone: true,
  
  templateUrl: './post-cheque.component.html',
  styleUrls: ['./post-cheque.component.scss']
})
export class PostChequeComponent {

   // Déclaration des propriétés
  codeRemettant: string='';
  codeEnregistrement: string='';
  codeDevise: string='';
  montant: number=780;
  montantInteret: number=500;
  ribTire: string='';
  codeInstitution: string='';
  dateJournee: string='';
  dateCreation: string='';
  dateEcheance: string='';
  numLigne: number=8;
  idLdcOptions: number[] = [1, 2, 3, 4];
  numOptions: number[] = [101, 102, 103];
  codeAgenceOptions: string[] = ['A01', 'A02', 'A03'];
  selectedFile: File | null = null; 
 selectedImage!: string | ArrayBuffer | null;


  constructor(private snackBar: MatSnackBar) {}

  // Méthode pour gérer le téléchargement d'une image
  // onFileSelected(event: Event): void {
  //   const input = event.target as HTMLInputElement;
  //   if (input.files && input.files.length > 0) {
  //     this.selectedFile = input.files[0];
  //   }
  // }

  // Méthode pour soumettre le formulaire
  submitEffet(): void {
    // Logic for submitting the effet form data
    console.log('Effet soumis avec les informations suivantes :');
    console.log('Date Journée:', this.dateJournee);
    console.log('Nombre de lignes:', this.numLigne);
    console.log('Fichier sélectionné:', this.selectedFile);
    // Ajouter ici le code pour envoyer les données au backend
  }
 // Handle file selection for image upload
onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target && e.target.result) {
          this.selectedImage = e.target.result;  // Store the image data URL
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

 // Méthode pour afficher le snack-bar et réinitialiser le formulaire
openSnackBar(message: string, action: string): void {
  this.snackBar.open(message, action, {
    duration: 2000,
  });

  // Réinitialisation des champs du formulaire
  this.codeRemettant = '';
  this.codeEnregistrement = '';
  this.codeDevise = '';

  this.ribTire = '';
  this.codeInstitution = '';
  this.dateJournee = '';
  this.dateCreation = '';
  this.dateEcheance = '';
  this.selectedImage = null;  // Réinitialisation de l'image sélectionnée

  // Si vous utilisez un formulaire Angular formGroup, vous pouvez également faire
  // this.formGroup.reset();
}


}
