import { Component } from '@angular/core';
import { MethodeService } from '../Services/methode.service';
import { MatDialog } from '@angular/material/dialog';
import { AddFildsComponent } from './add-filds/add-filds.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-filds',
  templateUrl: './filds.component.html',
  styleUrls: ['./filds.component.scss']
})
export class FildsComponent {
displayedColumns: string[] = ['Nom', 'Type', 'actions'];

  constructor(private articleService: MethodeService,public dialog: MatDialog ,    private snackBar: MatSnackBar
  ){}
  searchTerm: string = ''; 
  Articles : any[] = [];
 ngOnInit(): void {
    this.loadVoitures()
  }

  loadVoitures(): void {
    this.articleService.getArticles().subscribe(
      (data) => {

        this.Articles = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des filds', error);
      }
    );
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

getTypeClass(fieldType: string): string {
    return fieldType; // Utilise directement la valeur pour les classes CSS
}

  openEditDialog(voiture: any): void {
    const dialogRef = this.dialog.open(AddFildsComponent, {
      width: '600px',
      data: { voiture } // Passe la voi sélectionnée
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadVoitures();
      }
    });
  }

  deletefild(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      this.articleService.deletefilds(id).subscribe({
        next: () => {
          // this.messageService.add({ 
          //   severity: 'success', 
          //   summary: 'Succès', 
          //   detail: 'Catégorie supprimée avec succès !' 
          // });
          this.loadVoitures(); // Rafraîchir la liste après suppression
          this.snackBar.open('✅ supprimé avec succès', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
        },
        error: (error) => {
          {this.snackBar.open('❌ Erreur lors de la suppression', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-error']
          });}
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
      const dialogRef = this.dialog.open(AddFildsComponent, {
        width: '600px',
        data: null // Si null, c'est un ajout
   // Vous pouvez passer des données ici si nécessaire
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          // Ajoutez la nouvelle filiale à dataSource
         // this.dataSource = [...this.dataSource, result];
         this.loadVoitures();
        }
      });
    }

   
}
