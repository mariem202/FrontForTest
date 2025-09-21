import { Component, ViewChild } from '@angular/core';
import { ArticleService } from '../Services/article.service';
import { MatDialog } from '@angular/material/dialog';
import { AddArticleComponent } from './add-article/add-article.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss']
})
export class ArticleComponent {
displayedColumns: string[] = ['Nom', 'Description', 'actions'];
dataSource = new MatTableDataSource<any>();
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private articleService: ArticleService,public dialog: MatDialog ,     private snackBar: MatSnackBar ){}
  searchTerm: string = ''; 
  Articles : any[] = [];
 ngOnInit(): void {
    this.loadVoitures()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadVoitures(): void {
    this.articleService.getArticles().subscribe(
      (data) => {
        this.dataSource.data = data;
        this.Articles = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des Articles', error);
        
      }
    );
  }
  applyFilter() {
 
  }

  openEditDialog(voiture: any): void {
    const dialogRef = this.dialog.open(AddArticleComponent, {
      width: '600px',
      data: { voiture } // Passe la voi sélectionnée
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadVoitures();
      }
    });
  }

  deleteArticles(id: string) {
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
      this.articleService.deleteArticles(id).subscribe({
        next: () => {
          this.snackBar.open('Article supprimé avec succès !', 'Fermer', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadVoitures(); // Rafraîchir la liste après suppression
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
      const dialogRef = this.dialog.open(AddArticleComponent, {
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
