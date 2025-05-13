import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CategoriesService } from 'src/app/Services/categories.service';
import { AddEditCategoriesComponent } from './add-edit-categories/add-edit-categories.component';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-gestion-categories',
  templateUrl: './gestion-categories.component.html',
  styleUrls: ['./gestion-categories.component.scss']
})
export class GestionCategoriesComponent{
  displayedColumns: string[] = ['nom', 'description', 'action']; // Colonnes mises à jour
  dataSource: any[] = [];

  constructor(private categoryService:CategoriesService ,public dialog: MatDialog ,private messageService: MessageService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(
      (data) => {
        this.dataSource = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des catégories', error);
      }
    );
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(AddEditCategoriesComponent, {
      width: '600px',
      data: null // Si null, c'est un ajout
 // Vous pouvez passer des données ici si nécessaire
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Ajoutez la nouvelle filiale à dataSource
       // this.dataSource = [...this.dataSource, result];
       this.loadCategories();
      }
    });
  }

  openEditDialog(category: any): void {
  const dialogRef = this.dialog.open(AddEditCategoriesComponent, {
    width: '600px',
    data: category // Passe la catégorie sélectionnée
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.loadCategories();
    }
  });
}

// deleteCategory(id: string) {
//   if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
//     this.categoryService.deleteCategory(id).subscribe({
//       next: () => {
//         alert('Catégorie supprimée avec succès !');
//         this.loadCategories(); // Mise à jour de la liste
//       },
//       error: (error) => {
//         console.error('Erreur lors de la suppression:', error);
//         alert(error);  // Affichage du message d'erreur spécifique
//       }
//     });
//   }
// }

  deleteCategory(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Succès', 
            detail: 'Catégorie supprimée avec succès !' 
          });
          this.loadCategories(); // Rafraîchir la liste après suppression
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.messageService.add({ 
            severity: 'error', 
            summary: 'Erreur', 
            detail: 'Échec de la suppression' 
          });
        }
      });
    }
  }

 
}
