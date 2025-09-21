import { Component, ViewChild } from '@angular/core';
import { TarifService } from '../Services/tarif.service';
import { MatDialog } from '@angular/material/dialog';
import { AddEditTarifComponent } from './add-edit-tarif/add-edit-tarif.component';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-tarif',
  templateUrl: './tarif.component.html',
  styleUrls: ['./tarif.component.scss']
})
export class TarifComponent {
 displayedColumns: string[] = ['methode', 'article', 'critere', 'plage', 'prix', 'actions'];
 dataSource = new MatTableDataSource<any>();
   
   @ViewChild(MatPaginator) paginator!: MatPaginator;
   @ViewChild(MatSort) sort!: MatSort;
 constructor(private articleService: TarifService,public dialog: MatDialog ,private snackBar: MatSnackBar ){}
 ngOnInit(): void {
    this.loadTarifs();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

   loadTarifs(): void {
     this.articleService.getAllTarifs().subscribe(
      (data) => {

        this.dataSource.data = data;
        // console.log(this.dataSource)
      },
      (error) => {
        console.error('Erreur lors du chargement des Articles', error);
      }
    );
   }

    getArticleDisplay(article: any | null): string {
    return article || 'Non spécifié';
  }

  deleteTarif(id: string) {
    const snackBarRef = this.snackBar.open(
      'Voulez-vous vraiment supprimer cet article ?',
      'Confirmer',
      {
        duration: 5000, // 5 secondes pour répondre
        verticalPosition: 'top',
        horizontalPosition: 'center',
        panelClass: ['confirmation-snackbar']
      }
    );
  
    snackBarRef.onAction().subscribe(() => {
      this.articleService.deleteTarif(id).subscribe({
        next: () => {
          this.snackBar.open('Article supprimé avec succès !', 'Fermer', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadTarifs(); // Rafraîchir la liste après suppression
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.snackBar.open('Échec de la suppression', 'Fermer', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    });
  }

   openAddDialog(): void {
        const dialogRef = this.dialog.open(AddEditTarifComponent, {
          width: '600px',
          data: null // Si null, c'est un ajout
     // Vous pouvez passer des données ici si nécessaire
        });
    
        dialogRef.afterClosed().subscribe(result => {
          if (result) {
            // Ajoutez la nouvelle filiale à dataSource
           // this.dataSource = [...this.dataSource, result];
           this.loadTarifs();
          }
        });
      }

      openEditDialog(voiture: any): void {
          const dialogRef = this.dialog.open(AddEditTarifComponent, {
            width: '600px',
            data: { voiture } // Passe la voi sélectionnée
          });
        
          dialogRef.afterClosed().subscribe(result => {
            if (result) {
              this.loadTarifs();
            }
          });
        }
}
