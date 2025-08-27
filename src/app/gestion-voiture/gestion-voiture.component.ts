import { Component } from '@angular/core';
import { VoitureServiceService } from '../Services/voiture-service.service';
import { AddEditvoitureComponent } from './add-editvoiture/add-editvoiture.component';
import { MatDialog } from '@angular/material/dialog';
import { MethodeService } from '../Services/methode.service';
import { ConfigComponent } from './config/config.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-gestion-voiture',
  templateUrl: './gestion-voiture.component.html',
  styleUrls: ['./gestion-voiture.component.scss'],
  
})
export class GestionVoitureComponent {
displayedColumns: string[] = ['marque', 'modele', 'transporteurName', 'categorieNom', 'matriculeCar','actions'];
  // voitures = [
  //   { nom: 'Toyota Corolla', modele: '2022', prix: 25000 },
  //   { nom: 'Honda Civic', modele: '2023', prix: 27000 },
  //   { nom: 'Ford Focus', modele: '2021', prix: 22000 },
  // ];
  constructor(private paymentMethodService: MethodeService,private voitureService: VoitureServiceService,public dialog: MatDialog ,private confirmationService: ConfirmationService,private messageService: MessageService){}
  searchTerm: string = ''; 
  voitures : any[] = [];
  searchValue: string = '';
filteredVoitures: any[] = [];
 ngOnInit(): void {
    this.loadVoitures()
    this.filteredVoitures = this.voitures;
  }

  loadVoitures(): void {
    this.voitureService.getVoitures().subscribe(
      (data) => {

        this.voitures = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des catégories', error);
      }
    );
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.searchValue = filterValue;
  
    this.filteredVoitures = this.voitures.filter(voiture =>
      voiture.matriculeCar.toLowerCase().includes(filterValue) ||
      voiture.modele.toLowerCase().includes(filterValue)
    );
  }
  
  clearSearch() {
    this.searchValue = '';
    this.filteredVoitures = this.voitures;
  }

  openEditDialog(voiture: any): void {
    const dialogRef = this.dialog.open(AddEditvoitureComponent, {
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
    this.confirmationService.confirm({
      message: 'Voulez-vous vraiment supprimer cette voiture ?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.voitureService.deleteCategory(id).subscribe({
          next: () => {
            this.loadVoitures(); // Rafraîchir la liste
            this.messageService.add({
              severity: 'success',
              summary: 'Succès',
              detail: 'La voiture a été supprimée avec succès'
            });
          },
          error: (error) => {
            console.error('Erreur lors de la suppression:', error);
            this.messageService.add({
              severity: 'error',
              summary: 'Erreur',
              detail: 'Impossible de supprimer la voiture'
            });
          }
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Annulation',
          detail: 'La suppression a été annulée'
        });
      }
    });
  }
  


    openAddDialog(): void {
      const dialogRef = this.dialog.open(AddEditvoitureComponent, {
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


viewDetails(voitureId: string): void {
  console.log("ID Voiture:", voitureId);
  
  this.paymentMethodService.getMethodByVoiture(voitureId).subscribe({
    next: (assignedMethods) => {
      const hasConfig = assignedMethods?.length > 0;
      
      if (hasConfig) {
        this.openConfigDialog(voitureId, assignedMethods, true);
      } else {
        this.paymentMethodService.getMethodes().subscribe({
          next: (allMethods) => {
            // Marquer toutes les méthodes comme non sélectionnées par défaut
            const methodsWithSelection = allMethods.map(m => ({ 
              ...m, 
              selected: false 
            }));
            this.openConfigDialog(voitureId, methodsWithSelection, false);
          },
          error: (err) => console.error('Erreur chargement méthodes:', err)
        });
      }
    },
    error: (err) => console.error('Erreur vérification méthodes:', err)
  });
}

private openConfigDialog(voitureId: string, methods: any[], hasConfig: boolean): void {
  const dialogRef = this.dialog.open(ConfigComponent, {
    width: '600px',
    data: {
      voitureId: voitureId,
      paymentMethods: methods,
      hasExistingConfig: hasConfig
    }
  });

  dialogRef.afterClosed().subscribe((selectedMethods?: any[]) => {
    if (selectedMethods) {
      // Traiter les méthodes sélectionnées
      this.paymentMethodService.AffecterMethode(voitureId)
        .subscribe({
          next: () => console.log('Configuration sauvegardée'),
          error: (err) => console.error('Erreur sauvegarde:', err)
        });
    }
  });
}
}
