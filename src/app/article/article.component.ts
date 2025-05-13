import { Component } from '@angular/core';
import { ArticleService } from '../Services/article.service';
import { MatDialog } from '@angular/material/dialog';
import { AddArticleComponent } from './add-article/add-article.component';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss']
})
export class ArticleComponent {
displayedColumns: string[] = ['Nom', 'Description', 'actions'];

  constructor(private articleService: ArticleService,public dialog: MatDialog ){}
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

  deleteCategory(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      this.articleService.deleteArticles(id).subscribe({
        next: () => {
          // this.messageService.add({ 
          //   severity: 'success', 
          //   summary: 'Succès', 
          //   detail: 'Catégorie supprimée avec succès !' 
          // });
          this.loadVoitures(); // Rafraîchir la liste après suppression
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
