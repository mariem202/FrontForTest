import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer } from '@angular/platform-browser';
import { CategoriesService } from '../Services/categories.service';
import { VoitureServiceService } from '../Services/voiture-service.service';
import { FilialesService } from '../Services/filiales.service';
import { DistanceService } from '../Services/distance.service';
import { User8serviceService } from '../Services/user8service.service';
import { DistanceComponent } from '../distance/distance.component';
import { MatDialog } from '@angular/material/dialog';
import { MethodComponent } from '../method/method.component';
import { MethodeService } from '../Services/methode.service';
import { ArticleService } from '../Services/article.service';
import { FRouteService } from '../Services/froute.service';
import { TarifService } from '../Services/tarif.service';
import { PageEvent } from '@angular/material/paginator';
import jsPDF from 'jspdf';


@Component({
  selector: 'app-route',
  templateUrl: './route.component.html',
  styleUrls: ['./route.component.scss']
})


export class RouteComponent {
 //displayedColumns: string[] = ['matricule','distance' , 'article', 'cout', 'actions'];
 displayedColumns: string[] = ['matricule','distance' , 'article','nbArticle','poids','critere', 'cout', 'actions'];

currentStep = 1;
  feuilleRouteForm: FormGroup;
  transporteurs: any[] = [];
  voitures: any[] = [];
  filiales: any[] = [];

  constructor(private fb: FormBuilder, private transportService: User8serviceService, private   articleService : ArticleService ,private feuilleRouteService: FRouteService,private voitureService: VoitureServiceService, private filialeService: FilialesService,private distanceService : DistanceService,public dialog: MatDialog,private paymentService : MethodeService, private tarifService:TarifService ) {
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
    this.loadTransporteurs();
    this.loadFiliales();
    this.loadArticles();
    this.loadFruilleRoutes();
  }
  getfildDisplay(article: any | null): string {
    return article || 'Non spécifié';
  }

  articles: any[] = [];

  FRoutes: any[] = [];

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
      console.log(this.FRoutes)
      
    },
    error: (err) => console.error('Erreur chargement des feuille', err)
  });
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


openAddDistanceDialog(): void {
  // // const dialogRef = this.dialog.open(DistanceComponent, {
  // //   width: '500px',
  // //   // data: {
  // //   //   filialeDepart: this.feuilleRouteForm.get('filialeDepart')?.value,
  // //   //   filialeArrivee: this.feuilleRouteForm.get('filialeArrivee')?.value
  // //   // }
  // // });

  // dialogRef.afterClosed().subscribe(result => {
  //   if (result) {
  //     // Recharge la distance après ajout
  //    // this.checkDistance();
  //   }
  // });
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
 // Ajoutez ces méthodes à votre composant
// submitFR() {
//   console.log("froute add")
  
//     // Récupération des valeurs brutes du formulaire
//     const formValues = this.feuilleRouteForm.getRawValue();
//     console.log("froute add2")
//     // Construction de l'objet à envoyer
//     const payload = {
//       matriculeVoiture: formValues.voitureId,
//       distanceId: this.selectedDistanceId, // À définir lors de la sélection de la distance
//       // Champs de la 3ème étape
//       ArticleId: formValues.articleId,
//       nbArticle: formValues.nbArticle,
//       poids: formValues.poids,
//       autre: formValues.autre,
//       autreValueInt: formValues.autreValueInt,
//       autreValuestring: formValues.autreValueString,
//       CoutTotal: this.calculateTotal() // Méthode à implémenter
//     };
//      console.log("FR",payload)

//     // Suppression des champs null/undefined
//     const cleanPayload = Object.fromEntries(
//       Object.entries(payload).filter(([_, v]) => v != null)
//     );

//     this.feuilleRouteService.addFRoute(cleanPayload).subscribe({
//       next: (response) => {
//         console.log('Feuille de route créée:', response);
//         //this.stepper.reset();
//       },
//       error: (err) => console.error('Erreur:', err)
//     });
  
// }
async submitFR() {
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
}


// private calculateTotal(): number {
//   const formValues = this.feuilleRouteForm.getRawValue();
//   let total = 0;
  
//   // Calcul basé sur la distance
//   if (formValues.distance) {
//     total += formValues.distance * 100; // Exemple: 100 par km
//   }
  
//   // Calcul basé sur les articles
//   if (formValues.articleId && formValues.nbArticle) {
//     total += formValues.nbArticle * 50; // Exemple: 50 par article
//   }
  
//   // Calcul basé sur le poids
//   if (formValues.poids) {
//     total += formValues.poids * 20; // Exemple: 20 par kg
//   }
  
//   return total;
// }

// Ajoutez cette propriété pour stocker les tarifs
// currentTarifs: {[methodId: string]: any} = {};

// Méthode pour calculer le coût total
// calculateTotalCost(): void {
//   const distance = this.feuilleRouteForm.get('distance').value;
//   const nbArticles = this.feuilleRouteForm.get('nbArticle').value || 1;
//   const poids = this.feuilleRouteForm.get('poids').value || 1;
//   const autreInt = this.feuilleRouteForm.get('autreValueInt') || 1;
  
//   if (!distance || this.paymentMethods.length === 0) {
//     this.calculatedPrice = null;
//     return;
//   }

//   let totalCost = 0;
//   let pendingRequests = this.paymentMethods.length;

//   this.paymentMethods.forEach(method => {
//     this.tarifService.getAllTarifsParmethode(method.id, distance).subscribe({
//       next: (tarifs) => {
//         const applicableTarif = tarifs.find(t => 
//           distance >= t.minValue && distance <= t.maxValue
//         );

//         if (applicableTarif) {
//           // Stocker le tarif pour affichage
//           this.currentTarifs[method.id] = applicableTarif;
          
//           // Calcul selon le critère
//           let methodCost = applicableTarif.price;
          
//           if (applicableTarif.criterionType === 'Article') {
//             methodCost *= nbArticles;
//           } 
//           else if (applicableTarif.criterionType === 'Poids') {
//             methodCost *= poids;
//           }
//           else if (applicableTarif.criterionType === 'Distance') {
//             methodCost = methodCost;
//           }
//           else
//           {
//             methodCost *= autreInt
//           }
//           // Pour 'Distance' et autres, on garde le prix direct
          
//           totalCost += methodCost;
//         }

//         pendingRequests--;
//         if (pendingRequests === 0) {
//           this.calculatedPrice = totalCost;
//           this.feuilleRouteForm.patchValue({
//             prix: totalCost
//           });
//         }
//       },
//       error: (err) => {
//         console.error(`Erreur tarif méthode ${method.name}`, err);
//         pendingRequests--;
//       }
//     });
//   });
// }

// Ajoutez ces propriétés dans votre classe component
currentTarifs: {[methodId: string]: any} = {};
calculatedPrice: number | null = null;
allTarifs: Tarif[] = [];
// calculateTotalCost(): void {
//   // Récupération des valeurs avec vérification de null
//   const distance = this.feuilleRouteForm.get('distance')?.value;
//   const nbArticles = this.feuilleRouteForm.get('nbArticle')?.value || 1;
//   const poids = this.feuilleRouteForm.get('poids')?.value || 1;
//   const autreInt = this.feuilleRouteForm.get('autreValueInt')?.value || 1;
  
//   // Vérification des valeurs requises
//   if (!distance || this.paymentMethods?.length === 0) {
//     this.calculatedPrice = null;
//     return;
//   }

//   let totalCost = 0;

//   this.paymentMethods.forEach(method => {
//   console.log("methodId", method.paymentMethodId, "distance", distance);
  
//   this.tarifService.getAllTarifsParmethode(method.paymentMethodId, distance).subscribe({
//     next: (tarifs) => {
//       // Exemple : stocker les tarifs dans une map par methodId
//       this.currentTarifs[method.paymentMethodId] = tarifs;
//       console.log("Tarifs reçus du backend pour", method.paymentMethodId, tarifs); 
//       // Ou bien concaténer dans un tableau général
//       // this.allTarifs.push(...tarifs);
      
//       console.log(`Tarifs pour la méthode ${method.paymentMethodId}:`, tarifs);
//     },
//     error: (err) => {
//       console.error(`Erreur lors de la récupération des tarifs pour la méthode ${method.paymentMethodId}`, err);
//     }
//   });
// });

// }


// Dans votre composant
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
  //   //structurer les données pour facturer 
  //    const factureData: FactureData = {
  //   transporteur: {
  //     id: this.feuilleRouteForm.value.transporteurId,
  //     name: this.transporteurs.find(t => t.id === this.feuilleRouteForm.value.transporteurId)?.name || ''
  //   },
  //   vehicule: {
  //     matricule: this.feuilleRouteForm.value.voitureId,
  //     marque: this.voitures.find(v => v.matricule === this.feuilleRouteForm.value.voitureId)?.marque || '',
  //     modele: this.voitures.find(v => v.matricule === this.feuilleRouteForm.value.voitureId)?.modele || ''
  //   },
  //   trajet: {
  //     depart: this.filiales.find(f => f.filialeid === this.feuilleRouteForm.value.filialeDepart)?.filialName || '',
  //     arrivee: this.filiales.find(f => f.filialeid === this.feuilleRouteForm.value.filialeArrivee)?.filialName || '',
  //     distance: this.feuilleRouteForm.value.distance,
  //     dateDepart: new Date()
  //   },
  //   paiement: {
  //     methodes: this.paymentMethods,
  //     detailsCalcul: this.prepareCalculationDetails(),
  //     total: this.calculatedPrice
  //   }
  // };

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
      this.applyFilters();
    },
    error: (err) => console.error('Erreur chargement', err)
  });
}

// Méthodes de filtrage
// filterByDate(date: Date) {
//   this.currentFilters.date = date;
//   this.applyFilters();
// }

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

// getRecapitulatif() {
//   const formValue = this.feuilleRouteForm.value;

//   const selectedTransporteur = this.transporteurs.find(t => t.id === formValue.transporteurId);
//   const selectedVoiture = this.voitures.find(v => v.matricule === formValue.voitureId);
//   const selectedFilialeDepart = this.filiales.find(f => f.filialeid === formValue.filialeDepart);
//   const selectedFilialeArrivee = this.filiales.find(f => f.filialeid === formValue.filialeArrivee);
//   const selectedArticle = this.articles.find(a => a.id === formValue.articleId);

//   const recap = {
//     transporteurNom: selectedTransporteur?.name || 'N/A',
//     voitureMatricule: selectedVoiture?.matriculeCar || 'N/A',
//     voitureModele: selectedVoiture?.modele || 'N/A',
//     filialeDepart: selectedFilialeDepart ? `${selectedFilialeDepart.filialName} - ${selectedFilialeDepart.entityCode}` : 'N/A',
//     filialeArrivee: selectedFilialeArrivee ? `${selectedFilialeArrivee.filialName} - ${selectedFilialeArrivee.entityCode}` : 'N/A',
//     distance: formValue.distance,
//     poids: formValue.poids,
//     article: selectedArticle?.name || '',
//     nbArticle: formValue.nbArticle,
//     autreInt: formValue.autreValueInt,
//     autreString: formValue.autreValueString,
//     total: this.calculatedPrice,
//     details: this.currentTarifs
//   };

//   console.table(recap); // Affichage console

//   return recap;
// }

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

downloadPDF(): void {
  // Implémentez la génération PDF avec jsPDF ou un service similaire
  // Exemple avec jsPDF:
  const doc = new jsPDF();
  // doc.html(document.getElementById('facture-content'), {
  //   callback: (pdf) => {
  //     pdf.save(`facture-${this.factureNumber}.pdf`);
  //   }
  // });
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