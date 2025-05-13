import { Component } from '@angular/core';
import { MethodeService } from '../Services/methode.service';
import { MatDialog } from '@angular/material/dialog';
import { AdMethodeComponent } from './ad-methode/ad-methode.component';
import { EditMethodeComponent } from './edit-methode/edit-methode.component';
import { FieldsDialogComponentComponent } from './fields-dialog-component/fields-dialog-component.component';

@Component({
  selector: 'app-method',
  templateUrl: './method.component.html',
  styleUrls: ['./method.component.scss']
})
export class MethodComponent {
displayedColumns: string[] = ['Nom', 'Description', 'actions'];

  constructor(private articleService: MethodeService,public dialog: MatDialog ){}
  searchTerm: string = ''; 
  Methodes : any[] = [];
 ngOnInit(): void {
    this.loadMethodes()
  }

  loadMethodes(): void {
    this.articleService.getMethodes().subscribe(
      (data) => {

        this.Methodes = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des methodes', error);
      }
    );
  }
  applyFilter() {
 
  }

  openEditDialog(voiture: any): void {
    const dialogRef = this.dialog.open(EditMethodeComponent, {
      width: '600px',
      data: { voiture } // Passe la voi sélectionnée
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadMethodes();
      }
    });
  }

  deleteCategory(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette Methode ?")) {
      this.articleService.deletefilds(id).subscribe({
        next: () => {
          // this.messageService.add({ 
          //   severity: 'success', 
          //   summary: 'Succès', 
          //   detail: 'Catégorie supprimée avec succès !' 
          // });
          this.loadMethodes(); // Rafraîchir la liste après suppression
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          // this.messageService.add({ 
          //   severity: 'error', 
          //   summary: 'Erreur', 
          //   detail: 'Échec de la suppression' 
          // });
        }
      });
    }
  }


    openAddDialog(): void {
      const dialogRef = this.dialog.open(EditMethodeComponent, {
        width: '600px',
        data: null // Si null, c'est un ajout
   // Vous pouvez passer des données ici si nécessaire
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          // Ajoutez la nouvelle filiale à dataSource
         // this.dataSource = [...this.dataSource, result];
         this.loadMethodes();
        }
      });
    }
  
  viewDetails(methodId: string): void {
  this.articleService.getFieldsByMethod(methodId).subscribe(methodFields => {
    if (methodFields && methodFields.length > 0) {
      console.log(methodFields)
      // ✅ La méthode a des champs associés → afficher dans une boîte de dialogue
      this.dialog.open(FieldsDialogComponentComponent, {
        
        data: {
          methodId: methodId,
          fields: methodFields,
          hasFields: true
        }
      });
    } else {
      // ❌ Aucun champ associé → charger tous les champs disponibles
      this.articleService.getArticles().subscribe(allFields => {
        this.dialog.open(FieldsDialogComponentComponent, {
          data: {
            methodId: methodId,
            fields: allFields,
            hasFields: false
          }
        });
      });
    }
  });
}

  }
