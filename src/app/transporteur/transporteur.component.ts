import { Component, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { User8serviceService } from '../Services/user8service.service';
import { MatDialog } from '@angular/material/dialog';
import { AddTransporteurComponent } from './add-transporteur/add-transporteur.component';
import { SelectionModel } from '@angular/cdk/collections';
import { forkJoin } from 'rxjs';
import { VoitureServiceService } from '../Services/voiture-service.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VoituresTransporteurComponent } from './voitures-transporteur/voitures-transporteur.component';

@Component({
  selector: 'app-transporteur',
  templateUrl: './transporteur.component.html',
  styleUrls: ['./transporteur.component.scss']
})
export class TransporteurComponent {
displayedColumns: string[] = [ 'select','name', 'email', 'telephone','status', 'actions'];
displayedColumns2: string[] = [ 'name', 'email', 'telephone', 'actions'];

  dataSource!: MatTableDataSource<Transporteur>;
  transporteurs: Transporteur[] = [];
  transloc : any[] = [];

  // @ViewChild(MatSort) sort: MatSort;

  constructor(
    private transporteurService: User8serviceService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private voitureService : VoitureServiceService
  ) { }

  ngOnInit(): void {
    this.loadTransporteurs();
    this.loadlocalTransporteurs();
  }

  loadTransporteurs(): void {
    this.transporteurService.getusers().subscribe({
      next: (data) => {
        this.transporteurs = data;
        this.dataSource = new MatTableDataSource(this.transporteurs);
        //this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des transporteurs', err);
      }
    });
  }

    desactivTrans(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      this.transporteurService.DesactifUser(id).subscribe({
        next: () => {
          this.loadlocalTransporteurs();
          this.loadTransporteurs();
          
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        
        }
      });
    }
  }

  openVoituresDialog(transporteurId: string): void {
    this.voitureService.getVoituresParTransporter(transporteurId).subscribe({
        next: (voitures) => {
            if (voitures.length > 0) {
                this.dialog.open(VoituresTransporteurComponent, {
                    width: '600px',
                    data: { voitures }
                });
            } else {
                this.snackBar.open('Ce transporteur n\'a aucune voiture attribuée', 'Fermer', {
                    duration: 3000
                });
            }
        },
        error: () => {
            this.snackBar.open('Erreur lors du chargement des voitures', 'Fermer', {
                duration: 3000
            });
        }
    });
}
   loadlocalTransporteurs(): void {
    this.transporteurService.getlocalusers().subscribe({
      next: (data) => {
        this.transloc = data;
        //this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des transporteurs local', err);
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(AddTransporteurComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadlocalTransporteurs();
      }
    });
  }

  openEditDialog(transporteur: Transporteur): void {
    const dialogRef = this.dialog.open(AddTransporteurComponent, {
      width: '500px',
      data: { transporteur }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTransporteurs();
      }
    });
  }

  selection = new SelectionModel<any>(true, []); // Pour la sélection multiple

/** Si le nombre d'éléments sélectionnés correspond au nombre total de lignes */
isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.transporteurs.length;
    return numSelected === numRows;
}

/** Sélectionne toutes les lignes si elles ne sont pas toutes sélectionnées, sinon désélectionne tout */
masterToggle(): void {
    this.isAllSelected() ?
        this.selection.clear() :
        this.transporteurs.forEach(row => this.selection.select(row));
}

/** Active tous les transporteurs sélectionnés */
activateSelected(): void {
    const selectedTransporteurs = this.selection.selected;
    
    if (selectedTransporteurs.length === 0) {
        //this.snackBar.open('Veuillez sélectionner au moins un transporteur', 'Fermer', {duration: 3000});
        return;
    }

    // Filtrer seulement les transporteurs inactifs
    const toActivate = selectedTransporteurs.filter(t => !this.isActive(t));
    
    if (toActivate.length === 0) {
       // this.snackBar.open('Les transporteurs sélectionnés sont déjà actifs', 'Fermer', {duration: 3000});
        return;
    }

    // Activer chaque transporteur
    const activationObservables = toActivate.map(transporteur => 
        this.transporteurService.addTransporteur(transporteur)
    );

    forkJoin(activationObservables).subscribe({
        next: () => {
           // this.snackBar.open(`${toActivate.length} transporteurs activés`, 'Fermer', {duration: 3000});
            this.selection.clear();
            this.loadlocalTransporteurs();
        },
        error: (err) => {
            //this.snackBar.open('Erreur lors de l\'activation multiple', 'Fermer', {duration: 3000});
        }
    });
}


  isActive(transporteur: Transporteur): boolean {
  return this.transloc.some((t: Transporteur) => t.email === transporteur.email);
}

//   toggleActivation(voiture: any): void {
//   this.transporteurService.getlocalusers().subscribe((data) => {
//       this.transloc = data;
//     });
//   // Vérifier si la filiale existe déjà dans la liste
//   const existeDeja = this.transloc.some(f => f.name === voiture.name && f.email === voiture.email);

//   if (!existeDeja) {
//     // Ajouter la filiale si elle n'existe pas encore
//     const formData = new FormData();
//     formData.append('name', voiture.name);
//     formData.append('email', voiture.email);
//     formData.append('telephone', voiture.telephone);

    

//     this.transporteurService.addTransporteur(voiture).subscribe({
//       next: () => {
//         console.log(`transpoteur ${voiture.name} ajoutée avec succès !`);
//       },
//       error: (error) => {
//         console.error("Erreur lors de l'ajout de transporteur:", error);
//       }
//     });
//   } else {
//     console.log("Ce transporteur existe déjà !");
//   }
// }

  // deleteTransporteur(id: number): void {
  //   // const dialogRef = this.dialog.open(ConfirmDialogComponent, {
  //   //   width: '400px',
  //   //   data: { 
  //   //     title: 'Confirmer la suppression',
  //   //     message: 'Êtes-vous sûr de vouloir supprimer ce transporteur?' 
  //   //   }
  //   // });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       this.transporteurService.deleteTransporteur(id).subscribe({
  //         next: () => {
  //           this.loadTransporteurs();
  //         },
  //         error: (err) => {
  //           console.error('Erreur lors de la suppression', err);
  //         }
  //       });
  //     }
  //   });
  // }

  toggleActivation(transporteur: any): void {
  // Vérification synchrone dans transloc
  const existeDeja = this.transloc.some(t => t.email === transporteur.email);
  
  if (existeDeja) {
    console.warn(`Le transporteur avec l'email ${transporteur.email} existe déjà !`);
    return;
  }

  // Si l'email n'existe pas, procéder à l'activation
  this.transporteurService.addTransporteur(transporteur).subscribe({
    next: () => {
      console.log(`Transporteur ${transporteur.name} activé avec succès !`);
      // Mettre à jour la liste après activation
      this.transporteurService.getlocalusers().subscribe({
        next: (data) => {
          this.transloc = data;
        },
        error: (err) => {
          console.error('Erreur lors du rafraîchissement:', err);
        }
      });
    },
    error: (error) => {
      console.error("Erreur lors de l'activation:", error);
    }
  });
}
}
export interface Transporteur {
  id: number;
  name: string;
  // prenom: string;
  email: string;
  telephone: string;
  // Ajoutez d'autres propriétés si nécessaire
}
