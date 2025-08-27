import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { VoitureServiceService } from '../Services/voiture-service.service';
import { FilialesService } from '../Services/filiales.service';
import { DistanceService } from '../Services/distance.service';
import { User8serviceService } from '../Services/user8service.service';
import { DistanceComponent } from '../distance/distance.component';
import { MatDialog } from '@angular/material/dialog';
import { MethodeService } from '../Services/methode.service';
import { ArticleService } from '../Services/article.service';
import { FRouteService } from '../Services/froute.service';
import { TarifService } from '../Services/tarif.service';
import { PageEvent } from '@angular/material/paginator';
import jsPDF from 'jspdf';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { ValidationPopupComponent } from './validation-popup/validation-popup.component';


@Component({
  selector: 'app-route',
  templateUrl: './route.component.html',
  styleUrls: ['./route.component.scss']
})


export class RouteComponent {
 //displayedColumns: string[] = ['matricule','distance' , 'article', 'cout', 'actions'];
 displayedColumns: string[] = ['matricule','transporteurName','distance' , 'article','nbArticle','poids','critere', 'cout','DateC','validationStatus', 'actions'];
 filterStatus: 'all' | 'validated' | 'notValidated' = 'all';
currentStep = 1;
  feuilleRouteForm: FormGroup;
  transporteurs: any[] = [];
  voitures: any[] = [];
  filiales: any[] = [];
  articles: any[] = [];

  FRoutes: any[] = [];

  constructor(private fb: FormBuilder,private router: Router, private transportService: User8serviceService, private   articleService : ArticleService ,private feuilleRouteService: FRouteService,private voitureService: VoitureServiceService, private filialeService: FilialesService,private distanceService : DistanceService,public dialog: MatDialog,private paymentService : MethodeService, private tarifService:TarifService ) {
    this.feuilleRouteForm = this.fb.group({
      // Étape 1
      transporteurId: ['', Validators.required],
      voitureId: ['', Validators.required],
      
      // Étape 2
      matricule: [{value: '', disabled: true}],
      modele: [{value: '', disabled: true}],
      filialeDepart: ['', Validators.required],
      filialeArrivee: ['', Validators.required],
      distance: ['', [Validators.required, Validators.min(1)]],
     // trajetSegments: this.fb.array([this.creerSegment()]),
     trajetSegments: this.fb.array([]),
      distanceTotale: [0],
      
      // Étape 3 (à compléter)
       articleId: [null],
      nbArticle: [null],
      poids: [null],
      autre: [null],
     autreValueInt: [null],
      autreValueString: [null]
    });
  }

  ngOnInit(): void {
    // Initialiser avec la date du jour
    this.applyDataFilter();
    this.initializeFilter();
    this.loadTransporteurs();
    this.loadFiliales();
    this.loadArticles();
    this.loadFruilleRoutes();
    
  }

  openValidationPopup(voiture: any) {
    this.dialog.open(ValidationPopupComponent, {
      width: '800px',
      data: voiture
    });
  }

  getfildDisplay(article: any | null): string {
    return article || 'Non spécifié';
  }



// Méthode pour charger les articles
loadArticles(): void {
  this.articleService.getArticles().subscribe({
    next: (data) => {
      this.articles = data;
    },
    error: (err) => console.error('Erreur chargement articles', err)
  });
}
  loadTransporteurs(): void {
    this.transportService.getlocalusers().subscribe(data => {
      this.transporteurs = data;
    });
  }

  loadVoitures(transporterId: string): void {
    this.voitureService.getVoituresParTransporter(transporterId).subscribe(data => {
      this.voitures = data;
      console.log("transv",data)
      this.feuilleRouteForm.get('voitureId')?.reset();
    });
  }

  loadFiliales(): void {
    this.filialeService.getFilialeslocal().subscribe(data => {
      this.filiales = data;
    });
  }

loadFruilleRoutes(): void {
  this.feuilleRouteService.getFroutes().subscribe({
    next: (data) => {
      this.FRoutes = data;
      this.originalData = [...data]; // sauvegarde
      this.dataSource.data = data;   // affichage initial
      console.log(this.FRoutes)
      this.applyFilter();
      
    },
    error: (err) => console.error('Erreur chargement des feuille', err)
  });
}
// initializeFilter() {
//   this.dataSource.filterPredicate = (data: any, filter: string) => {
//     const filterObject = JSON.parse(filter);
    
//     // Filtre par statut
//     switch(filterObject.status) {
//       case 'validated': return data.validation === true;
//       case 'notValidated': return data.validation === false;
//       default: return true; // 'all'
//     }
//   };
// }

// initializeFilter() {
//   this.dataSource.filterPredicate = (data: any, filter: string) => {
//     const filterObject = JSON.parse(filter);

//     switch (filterObject.status) {
//       case 'validated':
//         return data.validation === true;
//       case 'notValidated':
//         return data.validation === false;
//       default:
//         return true; // 'all'
//     }
//   };
// }

initializeFilter() {
  this.dataSource.filterPredicate = (data: any, filter: string) => {
    if (!filter) return true;
    
    const filterValue = JSON.parse(filter);
    console.log('Filtre appliqué:', filterValue); // Debug
    
    switch(filterValue?.status) {
      case 'validated': return data.validation === true;
      case 'notValidated': return data.validation === false;
      default: return true; // Cas 'all' ou undefined
    }
  };
}


applyFilter(status?: 'all' | 'validated' | 'notValidated') {
  // Utilise le paramètre ou la valeur courante
  const filterToApply = status || this.filterStatus;
  console.log('Application du filtre:', filterToApply);
  
  this.dataSource.filter = JSON.stringify({
    status: filterToApply
  });
}


// 4. Application du filtre
// applyFilter() {
//   this.dataSource.filter = JSON.stringify({
//     status: this.filterStatus
//   });
// }
// applyFilter() {
//   this.dataSource.filterPredicate = (data: any, filter: string) => {
//     const filterObject = JSON.parse(filter);  
//     const matchesStatus = 
//       filterObject.status === 'all' ||
//       (filterObject.status === 'validated' && data.validation) ||
//       (filterObject.status === 'notValidated' && !data.validation);
    
//     return matchesStatus;
//   };

//   this.dataSource.filter = JSON.stringify({
//     searchText: this.searchText?.toLowerCase(),
//     status: this.filterStatus
//   });
// }

// Méthode pour changer le filtre de statut
changeStatusFilter(status: 'all' | 'validated' | 'notValidated') {
  this.filterStatus = status;
  this.filterStatus = status;
  console.log('Filtre sélectionné:', status);
  this.applyFilter();
}
  

  onTransporteurChange(): void {
    const transporteurId = this.feuilleRouteForm.get('transporteurId')?.value;
    console.log(transporteurId)
    if (transporteurId) {
      this.loadVoitures(transporteurId);
    }
  }
 showAddButton : boolean = false
  onVoitureSelect(): void {
    const voitureId = this.feuilleRouteForm.get('voitureId')?.value;
    const selectedVoiture = this.voitures.find(v => v.matricule === voitureId);
    console.log('vid',selectedVoiture)
    if (selectedVoiture) {
      this.feuilleRouteForm.patchValue({
        matricule: selectedVoiture.matriculeCar,
        modele: selectedVoiture.modele
      });
      this.loadVehiclePaymentMethods();
      
    }
  }

// feuille-route.component.ts
openDistanceDialog(): void {
  const dialogRef = this.dialog.open(DistanceComponent, {
    width: '900px',
    height: '700px',
    data: {
      filialeDepart: this.feuilleRouteForm.get('filialeDepart')?.value,
      filialeArrivee: this.feuilleRouteForm.get('filialeArrivee')?.value
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result?.refresh) {
      //this.checkDistance(); // Rafraîchir la distance si ajout effectué
    }
  });
}

distanceAvailable: boolean = true;
showAddButton2: boolean = true;

// Méthode appelée quand une filiale change
onFilialeChange(): void {
  const departureId = this.feuilleRouteForm.get('filialeDepart')?.value;
  const arrivalId = this.feuilleRouteForm.get('filialeArrivee')?.value;
 console.log("si", departureId, arrivalId )
  if (departureId && arrivalId) {
    console.log("chek done")
    this.checkDistance(departureId, arrivalId);
    
  }
}
 selectedDistanceId: string='';

// Méthode pour vérifier la distance
checkDistance(departureId: string, arrivalId: string): void {
  this.distanceService.getDistanceByFiliales(departureId, arrivalId).subscribe({
    next: (res) => {
      if (res && res.distanceKm) {
        this.selectedDistanceId = res.id;
        this.feuilleRouteForm.patchValue({ distance: res.distanceKm });
        this.distanceAvailable = true;
        this.showAddButton = false;
      } else {
        this.feuilleRouteForm.get('distance')?.reset();
        this.distanceAvailable = false;
        this.showAddButton = true;
      }
    },
    error: () => {
      this.distanceAvailable = false;
      this.showAddButton = true;
    }
  });
}


openAddDistanceDialog2(): void {

}
// Méthode pour vérifier la distance
checkDistance2(): void {
  const departureId = this.feuilleRouteForm.get('filialeDepart')?.value;
  const arrivalId = this.feuilleRouteForm.get('filialeArrivee')?.value;

  if (departureId && arrivalId) {
    this.distanceService.getDistanceByFiliales(departureId, arrivalId).subscribe({
      next: (distance) => {
        if (distance) {
          this.feuilleRouteForm.patchValue({ distance });
          this.showAddButton = false;
        } else {
          this.feuilleRouteForm.get('distance')?.reset();
          this.showAddButton = true;
        }
      },
      error: () => {
        this.showAddButton = true;
      }
    });
  }
}
  nextStep(): void {
    this.currentStep ++;
    console.log("next")
  }

  prevStep(): void {
    this.currentStep--;
  }

 
//3eme etap methode et flds 
paymentMethods: PaymentMethod[] = [];
  allPaymentFields: DynamicField[] = [];
loadVehiclePaymentMethods(): void {
    const voitureId = this.feuilleRouteForm.get('voitureId')?.value;
    console.log('vId',voitureId)
    if (voitureId) {
      this.paymentService.getMethodByVoiture(voitureId).subscribe({
        next: (methods) => {
          this.paymentMethods = methods;
          console.log('les methdes',this.paymentMethods)
          this.generateAllFormFields();
        }
      });
    }
  }



groupedFields: {[methodId: string]: any[]} = {};

generateAllFormFields(): void {
  // Reset avec typage explicite
  this.allPaymentFields = [] as DynamicField[];
  
  this.paymentMethods.forEach((method: PaymentMethod) => {
   console.log("methID",method.paymentMethodId)
    this.paymentService.getFieldsByMethod(method.paymentMethodId).subscribe({
      
      next: (fields: PaymentField[]) => {
        fields
          .sort((a: PaymentField, b: PaymentField) => (a.order || 0) - (b.order || 0))
          .forEach((field: PaymentField) => {
            const fieldName = `payment_${method.paymentMethodId}_${field.fieldName.toLowerCase()}`;
            const defaultValue = field.fieldName === 'Article' ? null : '';
             console.log("fil",fieldName)
            // Ajout au formulaire avec typage
            this.feuilleRouteForm.addControl(
              fieldName,
              new FormControl('', this.getValidators(field.fieldType))
            );
           

            // Ajout avec objet typé
            this.allPaymentFields.push({
              id: field.id,
              name: fieldName,
              label: `${field.fieldName}`,
              type: field.fieldName === 'Article' ? 'select' : this.getInputType(field.fieldType),
              methodName: method.name,
              paymentMethodId: method.paymentMethodId 
            } as DynamicField);
          });
           console.log('tout les filds,', this.allPaymentFields)
      },
      error: (err) => console.error(`Error loading fields for method ${method.id}`, err)
    });
  });
}
 private getInputType(fieldType: string): string {
    switch(fieldType.toLowerCase()) {
      case 'decimal': return 'number';
      case 'int': return 'number';
      default: return 'text';
    }
  }

  private getValidators(fieldType: string): ValidatorFn[] {
    const validators: ValidatorFn[] = [Validators.required];
    
    if (fieldType.toLowerCase() === 'decimal') {
      validators.push(Validators.pattern(/^\d+\.?\d*$/));
    } else if (fieldType.toLowerCase() === 'int') {
      validators.push(Validators.pattern(/^\d+$/));
    }

    return validators;
  }

/*async submitFR() {
   await this.calculateTotalCost(); 
  console.log('prix this.calculatedPrice',this.calculatedPrice)
  const formValue = this.feuilleRouteForm.getRawValue();
  const payload: any = {
    MatriculeVoiture: formValue.voitureId,
    DistanceId: this.selectedDistanceId,
    CoutTotal: this.calculatedPrice
  };

  // Gestion des différents types de champs
  this.allPaymentFields.forEach(field => {
    const value = this.feuilleRouteForm.get(field.name)?.value;
    
    if (field.label === 'Poids') {
      payload.poids = formValue.poids;
    } 
    else if (field.label === 'Article') {
      payload.ArticleId = formValue.articleId;
      payload.nbArticle = formValue.nbArticle;
    }
    else {
      
      // payload.autreValue = value;
      if(field.label !== 'Distance')
      {
                payload.autre = field.label;
      
      // Détermine le type de la valeur
      if (field.type === 'number'  )  {
        payload.autreValueInt = formValue.autreValueInt;
        payload.autreValuestring = null;
      } else {
        payload.autreValuestring = formValue.autreValueString;
        payload.autreValueInt = null;
      }
      }
    }
  });
  console.log("FR",payload)

  this.feuilleRouteService.addFRoute(payload).subscribe({
    next: (res) => {console.log('Succès', res);this.generateFacture()},
    error: (err) => console.error('Erreur', err)
  });
  //  const details = {
  //   transporteur: formValue.transporteurId,
  //   vehicule:  payload.voitureId,
  //   matricule:formValue.matricule,
  //   modele:formValue.modele,
  //   filialeDepart: formValue.filialeDepart,
  //   filialeArrivee: formValue.filialeArrivee,    
  //   distance: formValue.distance,
  //   paiement: this.currentTarifs,
  //   total: this.calculatedPrice
  // };
}*/


async submitFR() {
  await this.calculateTotalCost(); 
  console.log('prix this.calculatedPrice', this.calculatedPrice);
  
  const formValue = this.feuilleRouteForm.getRawValue();
  
  // Préparer le payload de base
  const payload: any = {
    MatriculeVoiture: formValue.voitureId,
    CoutTotal: this.calculatedPrice,
    distanceTotal:this.getTotalDistance,
    dateCeation:new Date().toLocaleDateString('fr-CA'),
    distancesSegment: [] // Initialiser le tableau des segments
  };

  // Ajouter le segment principal (première étape)
  if (this.selectedDistanceId) {
    payload.distancesSegment.push({
      distanceId: this.selectedDistanceId
    });
  }

  // Ajouter les segments supplémentaires
  this.segmentsSupplementaires.forEach(segment => {
    if (segment.distanceId) { // Assurez-vous que segment.distanceId est défini dans votre composant
      payload.distancesSegment.push({
        distanceId: segment.distanceId
      });
    }
  });

  // Gestion des différents types de champs
  this.allPaymentFields.forEach(field => {
    const value = this.feuilleRouteForm.get(field.name)?.value;
    
    if (field.label === 'Poids') {
      payload.poids = formValue.poids;
    } 
    else if (field.label === 'Article') {
      payload.ArticleId = formValue.articleId;
      payload.nbArticle = formValue.nbArticle;
    }
    else {
      if (field.label !== 'Distance') {
        payload.autre = field.label;
        
        if (field.type === 'number') {
          payload.autreValueInt = formValue.autreValueInt;
          payload.autreValuestring = null;
        } else {
          payload.autreValuestring = formValue.autreValueString;
          payload.autreValueInt = null;
        }
      }
    }
  });

  console.log("FR Payload:", payload);

  this.feuilleRouteService.addFRoute(payload).subscribe({
    next: (res) => {
      console.log('Succès', res);
      this.generateFacture();
    },
    error: (err) => console.error('Erreur', err)
  });
}


// Ajoutez ces propriétés dans votre classe component
currentTarifs: {[methodId: string]: any} = {};
calculatedPrice: number | null = null;
allTarifs: Tarif[] = [];

async calculateTotalCost(): Promise<void> {
  return new Promise<void>((resolvePromise) => {  // Renommez le paramètre
    const distance = this.feuilleRouteForm.get('distance')?.value;
    const nbArticles = this.feuilleRouteForm.get('nbArticle')?.value || 1;
    const poids = this.feuilleRouteForm.get('poids')?.value || 1;
    const autreInt = this.feuilleRouteForm.get('autreValueInt')?.value || 1;

    if (!distance || this.paymentMethods?.length === 0) {
      this.calculatedPrice = null;
      resolvePromise();  // Utilisez le nouveau nom
      return;
    }


    let totalCost = 0;
    let methodsProcessed = 0;

    this.paymentMethods.forEach(method => {
      this.tarifService.getAllTarifsParmethode(method.paymentMethodId, distance).subscribe({
        next: (tarifs) => {
          this.currentTarifs[method.paymentMethodId] = tarifs;

          tarifs.forEach(tarif => {
            let cost = 0;
            switch (tarif.criterionType) {
              case 'Article':
                cost = tarif.price * nbArticles;
                break;
              case 'Poids':
                cost = tarif.price * poids;
                break;
              case 'Autre':
                cost = tarif.price * autreInt;
                break;
              case 'Distance':
              default:
                cost = tarif.price;
                break;
            }
            totalCost += cost;
          });

          methodsProcessed++;
          if (methodsProcessed === this.paymentMethods.length) {
            this.calculatedPrice = totalCost;
            resolvePromise();  // Utilisez le nouveau nom
          }
        },
        error: (err) => {
          console.error(err);
          methodsProcessed++;
          if (methodsProcessed === this.paymentMethods.length) {
            resolvePromise();  // Utilisez le nouveau nom
          }
        }
      });
    });
  });
}
getMethodIcon(method: any): string {
  switch(method.criterionType) {
    case 'Article': return 'inventory';
    case 'Poids': return 'fitness_center';
    case 'Distance': return 'directions_car';
    default: return 'payments';
  }
  
}




// Ajoutez ces getters pour simplifier l'accès dans le template
get nbArticles(): number {
  return this.feuilleRouteForm.get('nbArticle')?.value || 1;
}

get poids(): number {
  return this.feuilleRouteForm.get('poids')?.value || 1;
}

get autreInt(): number {
  return this.feuilleRouteForm.get('autreValueInt')?.value || 1;
}

feuillesRoute: any[] = [];
filteredFeuillesRoute: any[] = [];
pageSize = 10;
currentPage = 0;
totalItems = 0;

// Filtres
currentFilters = {
  date: null,
  transporteurId: ''
};

loadFeuillesRoute() {
  this.feuilleRouteService.getFroutes().subscribe({
    next: (data) => {
      this.feuillesRoute = data;
      this.filteredFeuillesRoute = [...data];
      this.totalItems = data.length;
      this.dataSource = new MatTableDataSource(data); // <-- AJOUT IMPORTANT
      this.initializeFilter();
      this.applyFilter();
      this.applyFilters();
    },
    error: (err) => console.error('Erreur chargement', err)
  });
}



filterByTransporteur(id: string) {
  this.currentFilters.transporteurId = id;
  this.applyFilters();
}

applyFilters() {
  let results = [...this.feuillesRoute];
  
  // Filtre par date
  if (this.currentFilters.date) {
    const filterDate = new Date(this.currentFilters.date);
    results = results.filter(fr => 
      new Date(fr.dateCreation).toDateString() === filterDate.toDateString()
    );
  }
  
  // Filtre par transporteur
  if (this.currentFilters.transporteurId) {
    results = results.filter(fr => 
      fr.transporteurId === this.currentFilters.transporteurId
    );
  }
  
  this.filteredFeuillesRoute = results;
  this.totalItems = results.length;
}

// Pagination
onPageChange(event: PageEvent) {
  this.pageSize = event.pageSize;
  this.currentPage = event.pageIndex;
}

// Voir détails
viewDetails(id: string) {
  // Implémentez la navigation ou l'affichage des détails
}



showFacture: boolean = false;

factureData: any = {};
generateFacture(): void {
  const formData = this.feuilleRouteForm.value;

  const selectedTransporteur = this.transporteurs.find(t => t.id === formData.transporteurId);
  const selectedVoiture = this.voitures.find(v => v.matricule === formData.voitureId);
  const filialeDepart = this.filiales.find(f => f.filialeid === formData.filialeDepart);
  const filialeArrivee = this.filiales.find(f => f.filialeid === formData.filialeArrivee);
  const selectedArticle = this.articles.find(a => a.id === formData.articleId);

  this.factureData = {
    transporteur: selectedTransporteur?.name,
    voiture: `${selectedVoiture?.matriculeCar} - ${selectedVoiture?.marque} ${selectedVoiture?.modele}`,
    trajet: {
      matricule: formData.matricule,
      modele: formData.modele,
      depart: `${filialeDepart?.filialName} - ${filialeDepart?.entityCode}`,
      arrivee: `${filialeArrivee?.filialName} - ${filialeArrivee?.entityCode}`,
      distance: formData.distance,
    },
    paiement: {
      poids: formData.poids,
      article: selectedArticle?.name,
      nbArticle: formData.nbArticle,
      autreValueInt: formData.autreValueInt,
      autreValueString: formData.autreValueString,
      total: this.calculatedPrice,
      details: this.currentTarifs
    }
  };
  console.log('facture',this.factureData)

  this.showFacture = true; // pour afficher le bloc facture
}

printFacture(): void {
  window.print();
}


// segments: any[] = [];
// distances: number[] = [];
// distanceTotale = 0;

// ajouterSegment(): void {
//   this.segments.push({
//     depart: '',
//     arrivee: ''
//   });
// }
// calculerDistance(index: number): void {
//   let departId, arriveeId;

//   if (index === 0) {
//     // Premier segment (formulaire principal)
//     departId = this.feuilleRouteForm.get('filialeDepart')?.value;
//     arriveeId = this.feuilleRouteForm.get('filialeArrivee')?.value;
//   } else {
//     // Segments supplémentaires
//     departId = this.segments[index-1].depart;
//     arriveeId = this.segments[index-1].arrivee;
//   }

//   if (departId && arriveeId) {
//     this.distanceService.getDistanceByFiliales(departId, arriveeId).subscribe({
//       next: (distance) => {
//         this.distances[index] = distance;
//         this.calculerDistanceTotale();
//       },
//       error: () => {
//        // this.openAddDistanceDialog(index);
//       }
//     });
//   }
// }

// calculerDistanceTotale(): void {
//   this.distanceTotale = this.distances.reduce((total, distance) => total + (distance || 0), 0);
// }

// Ajoutez cette propriété à votre composant
segmentsSupplementaires: any[] = [];

// Modifiez votre méthode onFilialeChange
onFilialeChange2(segmentIndex: number): void {
  let departureId, arrivalId;
 

  if (segmentIndex === 0) {
    // Premier segment (formulaire principal)
    departureId = this.feuilleRouteForm.get('filialeDepart')?.value;
    arrivalId = this.feuilleRouteForm.get('filialeArrivee')?.value;
  } else {
    // Segments supplémentaires
    const segment = this.segmentsSupplementaires[segmentIndex - 1];
    departureId = segment.depart;
    arrivalId = segment.arrivee;
  }


  if (departureId && arrivalId) {
    this.checkDistance3(departureId, arrivalId, segmentIndex);
  }
}

// Adaptez votre méthode checkDistance
// checkDistance3(departureId: string, arrivalId: string, segmentIndex: number): void {
//   this.distanceService.getDistanceByFiliales(departureId, arrivalId).subscribe({
//     next: (res) => {
//       if (res && res.distanceKm) {
//         if (segmentIndex === 0) {
//           this.selectedDistanceId = res.id;
//           this.feuilleRouteForm.patchValue({ distance: res.distanceKm });
//           this.distanceAvailable = true;
//         } else {
//           this.segmentsSupplementaires[segmentIndex - 1].distance = res.distanceKm;
//           this.segmentsSupplementaires[segmentIndex - 1].distanceId=res.id;
//           this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable = true;
//           this.distanceAvailable = true;
//           console.log("diiiiiiiiiist",this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable )
//         }
//       } else {
//         if (segmentIndex === 0) {
//           this.feuilleRouteForm.get('distance')?.reset();
//           this.distanceAvailable = false;
//         } else {
//           this.segmentsSupplementaires[segmentIndex - 1].distance = null;
//           this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable = false;
//           this.distanceAvailable = false;
//         }
        
//       }
//       console.log("avaibe", this.distanceAvailable )
//     },
//     error: () => {
//       if (segmentIndex === 0) {
//         this.distanceAvailable = false;
//       } else {
//         this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable = false;
//       }
//     }
//   });
// }

checkDistance3(departureId: string, arrivalId: string, segmentIndex: number): void {
  this.distanceService.getDistanceByFiliales(departureId, arrivalId).subscribe({
    next: (res) => {
      if (res && res.distanceKm) {
        this.applyDistanceResult(res, segmentIndex);
      } else {
        // Si pas trouvé, on essaie dans l’autre sens
        this.distanceService.getDistanceByFiliales(arrivalId, departureId).subscribe({
          next: (res2) => {
            if (res2 && res2.distanceKm) {
              this.applyDistanceResult(res2, segmentIndex);
            } else {
              this.resetDistance(segmentIndex);
            }
          },
          error: () => this.resetDistance(segmentIndex)
        });
      }
    },
    error: () => {
      // En cas d'erreur initiale, on tente dans l'autre sens
      this.distanceService.getDistanceByFiliales(arrivalId, departureId).subscribe({
        next: (res2) => {
          if (res2 && res2.distanceKm) {
            this.applyDistanceResult(res2, segmentIndex);
          } else {
            this.resetDistance(segmentIndex);
          }
        },
        error: () => this.resetDistance(segmentIndex)
      });
    }
  });
}

private applyDistanceResult(res: any, segmentIndex: number): void {
  if (segmentIndex === 0) {
    this.selectedDistanceId = res.id;
    this.feuilleRouteForm.patchValue({ distance: res.distanceKm });
    this.distanceAvailable = true;
  } else {
    this.segmentsSupplementaires[segmentIndex - 1].distance = res.distanceKm;
    this.segmentsSupplementaires[segmentIndex - 1].distanceId = res.id;
    this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable = true;
    this.distanceAvailable = true;
  }
}

private resetDistance(segmentIndex: number): void {
  if (segmentIndex === 0) {
    this.feuilleRouteForm.get('distance')?.reset();
    this.distanceAvailable = false;
  } else {
    this.segmentsSupplementaires[segmentIndex - 1].distance = null;
    this.segmentsSupplementaires[segmentIndex - 1].distanceAvailable = false;
    this.distanceAvailable = false;
  }
}




// Ajoutez cette méthode pour ajouter des segments
// ajouterSegment2(): void {
//     // Récupérer la dernière filiale d'arrivée
//   this.segmentsSupplementaires.push({
//     depart: '',
//     arrivee: '',
//     distance: null,
//     distanceAvailable: true
//   });
// }
ajouterSegment2(): void {
  // Récupérer la dernière filiale d'arrivée
  let derniereArrivee: string;

  if (this.segmentsSupplementaires.length === 0) {
    // Si c'est le premier segment supplémentaire, prendre l'arrivée du formulaire principal
    derniereArrivee = this.feuilleRouteForm.get('filialeArrivee')?.value;
  } else {
    // Sinon prendre l'arrivée du dernier segment supplémentaire
    derniereArrivee = this.segmentsSupplementaires[this.segmentsSupplementaires.length - 1].arrivee;
  }

  // Vérifier qu'il y a bien une filiale d'arrivée
  if (!derniereArrivee) {
    // this.snackBar.open('Veuillez d\'abord sélectionner la filiale d\'arrivée du segment précédent', 'OK', {
    //   duration: 3000
    // });
    return;
  }

  // Ajouter le nouveau segment avec la filiale de départ pré-remplie
  this.segmentsSupplementaires.push({
    depart: derniereArrivee,
    arrivee: '',
    distance: null,
    distanceAvailable: true,
    distanceId:''

  });
}

// Adaptez votre méthode openAddDistanceDialog
openAddDistanceDialog(segmentIndex: number): void {
  // Redirection vers le composant Distance avec les paramètres nécessaires
  this.router.navigate(['/Dist'])
}

getTotalDistance(): number {
  let total = 0;
  
  // Ajouter la distance principale
  const mainDistance = this.feuilleRouteForm.get('distance')?.value;
  if (mainDistance) {
    total += parseFloat(mainDistance);
  }
  
  // Ajouter les distances des segments supplémentaires
  this.segmentsSupplementaires.forEach(segment => {
    if (segment.distance) {
      total += parseFloat(segment.distance);
    }
  });
  
  return total;
}
searchText: string = '';

originalData: any[] = []; // Pour garder les données originales
dataSource = new MatTableDataSource<any>(); // DataSource du tableau

startDate: Date | null = null;
endDate: Date | null = null;
// exactDate: Date | null = null;
filterType: string = 'exacte'; // valeur par défaut
exactDate: Date | null= new Date(); // Date du jour par défaut

// applyDateFilter() {
//   if (!this.originalData) return;

//   if (this.filterType === 'plage' && this.startDate && this.endDate) {
//     const start = new Date(this.startDate).setHours(0, 0, 0, 0);
//     const end = new Date(this.endDate).setHours(23, 59, 59, 999);

//     this.dataSource.data = this.originalData.filter(item => {
//       const date = new Date(item.dateCeation).getTime();
//       return date >= start && date <= end;
//     });
//   } 
//   else if (this.filterType === 'exacte' && this.exactDate) {
//     const exact = new Date(this.exactDate).toDateString();
//     this.dataSource.data = this.originalData.filter(item => {
//       return new Date(item.dateCeation).toDateString() === exact;
//     });
//   } 
//   else {
//     this.dataSource.data = [...this.originalData]; // si champs vides
//   }
// }

applyDataFilter() { 
  let filtered = [...this.originalData];
   console.log('hi from onInit',filtered)
  // Filtre date
  if (this.filterType === 'plage' && this.startDate && this.endDate) {
    const start = new Date(this.startDate).setHours(0, 0, 0, 0);
    const end = new Date(this.endDate).setHours(23, 59, 59, 999);
    filtered = filtered.filter(item => {
      const date = new Date(item.dateCeation).getTime();
      return date >= start && date <= end;
    });
  } else if (this.filterType === 'exacte' && this.exactDate) {
    const exact = new Date(this.exactDate).toDateString();
    filtered = filtered.filter(item => new Date(item.dateCeation).toDateString() === exact);
  }

  // Filtre par texte (matricule OU transporteur)
  if (this.searchText.trim() !== '') {
    const term = this.searchText.trim().toLowerCase();
    filtered = filtered.filter(item =>
      (item.matriculeCar?.toLowerCase().includes(term)) ||
      (item.transporteurName?.toLowerCase().includes(term))
    );
  }

  this.dataSource.data = filtered;
  console.log('hi from onInit2',filtered)
}



clearDataFilter() {
  this.startDate = null;
  this.endDate = null;
  this.exactDate = null;
  this.searchText = '';
  this.dataSource.data = [...this.originalData];
}



}


interface PaymentMethod {
  id: string;
  voitureId: string;
  name: string;
  description: string;
  paymentMethodId:string;
}

interface PaymentField {
  id: string;
  fieldName: string;
  fieldType: 'string' | 'decimal' | 'int'; // ou enum si préféré
  order?: number;
}

interface DynamicField {
  id: string;
  name: string;
  label: string;
  type: string;
  methodName: string;
  paymentMethodId: string;
}
interface Tarif {
  id: string;
  paymentMethodId:string,
  nameMethode: string,
    articleId: string,
    nameArticle: string,
    criterionType: string,
    price: 150,
}
interface FactureData {
  transporteur: {
    id: string;
    name: string;
  };
  vehicule: {
    matricule: string;
    marque: string;
    modele: string;
  };
  trajet: {
    depart: string;
    arrivee: string;
    distance: number;
    dateDepart: Date;
  };
  paiement: {
    methodes: PaymentMethod[];
    detailsCalcul: any[];
    total: number;
  };
  articles?: any[];
}

//newwwwwwww affichage : 
// interface Segment {
//   depart: string;
//   arrivee: string;
//   distance: number;
// }

// interface Article {
//   nom: string;
//   quantite: number;
// }

// interface FeuilleRoute {
//   id: string;
//   transporteurName: string;
//   vehiculeMatricule: string;
//   vehiculeModele: string;
//   dateCreation: string;
//   statut: 'en_attente' | 'validee' | 'rejetee';
//   segments: Segment[];
//   distanceTotale: number;
//   articles: Article[];
//   poids: number;
//   prixCalcule: number;
//   commentaires?: string;
// }
