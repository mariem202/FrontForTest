import { Component } from '@angular/core';
import { TarifService } from '../Services/tarif.service';
import { MatDialog } from '@angular/material/dialog';
import { AddEditTarifComponent } from './add-edit-tarif/add-edit-tarif.component';

@Component({
  selector: 'app-tarif',
  templateUrl: './tarif.component.html',
  styleUrls: ['./tarif.component.scss']
})
export class TarifComponent {
 displayedColumns: string[] = ['methode', 'article', 'critere', 'plage', 'prix', 'actions'];
 constructor(private articleService: TarifService,public dialog: MatDialog  ){}
   dataSource : any[] = [];
 ngOnInit(): void {
    this.loadTarifs();
  }

   loadTarifs(): void {
     this.articleService.getAllTarifs().subscribe(
      (data) => {

        this.dataSource = data;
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
}
