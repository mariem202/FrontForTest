import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddFilialeDialogComponentComponent } from './add-filiale-dialog-component/add-filiale-dialog-component.component';
import { FilialesService } from '../Services/filiales.service';
import { SelectionModel } from '@angular/cdk/collections';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-activer-filial',
  templateUrl: './activer-filial.component.html',
  styleUrls: ['./activer-filial.component.scss']
})
export class ActiverFilialComponent {
 displayedColumns: string[] = ['select','FilialName', 'entityCode','status', 'actions'];
 displayedColumns2: string[] = ['FilialName', 'entityCode', 'actions'];


  filiales : any[] = [];
  filialesloc : any[] = [];
  constructor(public dialog: MatDialog,private filialService:FilialesService ) {}

   ngOnInit(): void {
    this.loadFiliale();
    this.loadlocalFiliale();
  }



  openAddDialog(): void {
  const dialogRef = this.dialog.open(AddFilialeDialogComponentComponent, {
    width: '500px',
    data: {} // Vous pouvez passer des données initiales ici si besoin
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      // Traitez les données retournées par le dialog si nécessaire
      console.log('Nouvelle filiale ajoutée:', result);
      // Vous pourriez ici actualiser votre tableau ou faire un appel API
    }
  });
}

toggleActivation(voiture: any): void {
  this.filialService.getFilialeslocal().subscribe((data) => {
      this.filialesloc = data;
    });
  // Vérifier si la filiale existe déjà dans la liste
  const existeDeja = this.filialesloc.some(f => f.filialName === voiture.filialName && f.entityCode === voiture.entityCode);

  if (!existeDeja) {
    // Ajouter la filiale si elle n'existe pas encore
    const formData = new FormData();
    formData.append('filialName', voiture.filialName);
    formData.append('entityCode', voiture.entityCode);
    formData.append('poleName', voiture.poleName);

    if (voiture.logo) {
      formData.append('logo', voiture.logo);
    }

    this.filialService.ajouterFiliale(voiture).subscribe({
      next: () => {
        console.log(`Filiale ${voiture.filialName} ajoutée avec succès !`);
      },
      error: (error) => {
        console.error("Erreur lors de l'ajout de la filiale:", error);
      }
    });
  } else {
    console.log("Cette filiale existe déjà !");
  }
}

loadFiliale(): void {
    this.filialService.getFiliales().subscribe({
      next: (data) => {
        this.filiales = data;
        //this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des filiales ', err);
      }
    });
  }

   loadlocalFiliale(): void {
    this.filialService.getFilialeslocal().subscribe({
      next: (data) => {
        this.filialesloc = data;
        //this.dataSource.sort = this.sort;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des filiales local', err);
      }
    });
  }

 selection = new SelectionModel<any>(true, []); // Pour la sélection multiple

/** Si le nombre d'éléments sélectionnés correspond au nombre total de lignes */
isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.filiales.length;
    return numSelected === numRows;
}

/** Sélectionne toutes les lignes si elles ne sont pas toutes sélectionnées, sinon désélectionne tout */
masterToggle(): void {
    this.isAllSelected() ?
        this.selection.clear() :
        this.filiales.forEach(row => this.selection.select(row));
}

/** Active tous les transporteurs sélectionnés */
activateSelected(): void {
    const selectedfiliales = this.selection.selected;
    
    if (selectedfiliales.length === 0) {
        //this.snackBar.open('Veuillez sélectionner au moins un transporteur', 'Fermer', {duration: 3000});
        return;
    }

    // Filtrer seulement les transporteurs inactifs
    const toActivate = selectedfiliales.filter(t => !this.isActive(t));
    
    if (toActivate.length === 0) {
       // this.snackBar.open('Les transporteurs sélectionnés sont déjà actifs', 'Fermer', {duration: 3000});
        return;
    }

    // Activer chaque transporteur
    const activationObservables = toActivate.map(transporteur => 
        this.filialService.ajouterFiliale(transporteur)
    );

    forkJoin(activationObservables).subscribe({
        next: () => {
           // this.snackBar.open(`${toActivate.length} transporteurs activés`, 'Fermer', {duration: 3000});
            this.selection.clear();
            this.loadlocalFiliale();
        },
        error: (err) => {
            //this.snackBar.open('Erreur lors de l\'activation multiple', 'Fermer', {duration: 3000});
        }
    });
}
 toggleActivation2(transporteur: any): void {
  // Vérification synchrone dans transloc
  const existeDeja = this.filialesloc.some(t => t.entityCode === transporteur.entityCode);
  
  if (existeDeja) {
    console.warn(`La filiale avec l'email ${transporteur.entityCode} existe déjà !`);
    return;
  }

  // Si l'email n'existe pas, procéder à l'activation
  this.filialService.ajouterFiliale(transporteur).subscribe({
    next: () => {
      console.log(`Transporteur ${transporteur.name} activé avec succès !`);
      // Mettre à jour la liste après activation
      this.filialService.getFilialeslocal().subscribe({
        next: (data) => {
          this.filialesloc = data;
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

  isActive(fil: any): boolean {
  return this.filialesloc.some((t:any) => t.entityCode === fil.entityCode);
}

desactivTrans(id: string) {
    if (confirm("Voulez-vous vraiment desactiver cette filiale ?")) {
      this.filialService.DesactifFiliale(id).subscribe({
        next: () => {
          this.loadlocalFiliale();
          this.loadFiliale();
          
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        
        }
      });
    }
  }

}
