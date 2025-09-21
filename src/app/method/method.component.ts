import { Component, ViewChild } from '@angular/core';
import { MethodeService } from '../Services/methode.service';
import { MatDialog } from '@angular/material/dialog';
import { AdMethodeComponent } from './ad-methode/ad-methode.component';
import { EditMethodeComponent } from './edit-methode/edit-methode.component';
import { FieldsDialogComponentComponent } from './fields-dialog-component/fields-dialog-component.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-method',
  templateUrl: './method.component.html',
  styleUrls: ['./method.component.scss']
})
export class MethodComponent {
displayedColumns: string[] = ['Nom', 'Description', 'actions'];
dataSource = new MatTableDataSource<any>();
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private articleService: MethodeService,public dialog: MatDialog,    private snackBar: MatSnackBar){}
  searchTerm: string = ''; 
  Methodes : any[] = [];
 ngOnInit(): void {
    this.loadMethodes()
  }

  
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  loadMethodes(): void {
    this.articleService.getMethodes().subscribe(
      (data) => {
        this.dataSource.data = data;
        this.Methodes = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des methodes', error);
        {this.snackBar.open('❌ Erreur lors du chargement des methodes', 'Fermer', {
          duration: 3000,
          panelClass: ['snackbar-error']
        });}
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

  deleteMethode(id: string) {
    const snackBarRef = this.snackBar.open(
      'Voulez-vous vraiment supprimer cette methode ?',
      'Confirmer',
      {
        duration: 5000, // 5 secondes pour répondre
        verticalPosition: 'top',
        horizontalPosition: 'center',
        panelClass: ['confirmation-snackbar']
      }
    );
  
    snackBarRef.onAction().subscribe(() => {
      this.articleService.deleteMethode(id).subscribe({
        next: () => {
          this.snackBar.open('Méthode supprimé avec succès !', 'Fermer', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadMethodes(); // Rafraîchir la liste après suppression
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
