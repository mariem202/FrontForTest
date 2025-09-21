import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FacturationServiceService } from 'src/app/Services/facturation-service.service';
import { TarifService } from 'src/app/Services/tarif.service';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { FRouteService } from 'src/app/Services/froute.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface LigneFacture {
  description: string;
  quantite: number;
  prixUnitaire: number;
  total: number;
}

@Component({
  selector: 'app-facture-generator',
  templateUrl: './facture-generator.component.html',
  styleUrls: ['./facture-generator.component.scss']
})
export class FactureGeneratorComponent {
  facture: any;
  tauxTVA = 0.19;
  lignesFacture: LigneFacture[] = [];
  factureDejaEnregistree = false;

  constructor(
    public dialogRef: MatDialogRef<FactureGeneratorComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackBar: MatSnackBar,
    private articleService: TarifService,
    private facturationService: FacturationServiceService,
    private feuilleRouteService: FRouteService,
  ) {
    this.preparerFacture();
    //this.loadTarifs();
  }
  ngOnInit() {
    this.loadTarifs();
  }

  preparerFacture() {
    const feuille = this.data.feuille;
    const montantHT = feuille.coutTotal;
    const tva = this.facturationService.calculerTVA(montantHT, this.tauxTVA);
    const montantTTC = this.facturationService.calculerMontantTTC(montantHT, this.tauxTVA);
    
    this.facture = {
      ...feuille,
      numeroFacture: feuille.numeroFacture || this.facturationService.generateNumeroFacture(),
      dateEmission: new Date().toISOString(),
      montantHT: montantHT,
      tauxTVA: this.tauxTVA,
      tva: tva,
      montantTTC: montantTTC,
      conditionsPaiement: '30 jours net',
      statut: 'À payer'
    };
    console.log("la facture",this.facture)
    this.factureDejaEnregistree = feuille.numeroFacture !== null && feuille.facturePDF !== null;
    console.log("Facture déjà enregistrée:", this.factureDejaEnregistree);
    //this.onEnregistrer()
  }

  onImprimer() {
    window.print();
  }

  onFermer2() {
    this.dialogRef.close(this.facture);
  }

  dataSource: any[] = [];

  loadTarifs(): void {
    this.articleService.getAllTarifs().subscribe(
      (data) => {
        this.dataSource = data;
        this.genererLignesFacture();
        if (!this.factureDejaEnregistree) {
          this.onEnregistrer();
        } else {
          console.log("La facture est déjà enregistrée, aucun besoin de ré-enregistrer");
          
        }
      },
      (error) => {
        console.error('Erreur lors du chargement des Articles', error);
      }
    );
  }

  genererLignesFacture() {
    this.lignesFacture = [];

    // === Article ===
    if (this.facture.articleName) {
      const prixUnitaire = this.getTarifUnitaire('Article', this.facture);
      const qte = this.facture.nbArticle || 1;
      this.lignesFacture.push({
        description: `Transport de ${this.facture.articleName}`,
        quantite: qte,
        prixUnitaire: prixUnitaire,
        total: prixUnitaire * qte
      });
    }

    // === Distances ===
    if (this.facture.distances && this.facture.distances.length > 0) {
      this.facture.distances.forEach((distance: any) => {
        const prixUnitaire = this.getTarifUnitaire('Distance', this.facture, distance);
        this.lignesFacture.push({
          description: `Trajet ${distance.filialNamedepart} → ${distance.filialNameArrive}`,
          quantite: distance.distanceKm,
          prixUnitaire: prixUnitaire,
          total: prixUnitaire * 1
        });
      });
    }

    // === Poids ===
    if (this.facture.poids) {
      const prixUnitaire = this.getTarifUnitaire('Poids', this.facture);
      this.lignesFacture.push({
        description: `Poids total`,
        quantite: this.facture.poids,
        prixUnitaire: prixUnitaire,
        total: prixUnitaire * this.facture.poids
      });
    }

    // === Autre ===
    if (this.facture.autre && this.facture.autreValueInt) {
      const prixUnitaire = this.getTarifUnitaire('Autre', this.facture);
      this.lignesFacture.push({
        description: this.facture.autre,
        quantite: this.facture.autreValueInt,
        prixUnitaire: prixUnitaire,
        total: prixUnitaire * this.facture.autreValueInt
      });
    }

    // === Heure ===
    if (this.facture.estimatedDuration && this.facture.estimatedDuration.totalHours) {
      const prixUnitaire = this.getTarifUnitaire('Heur', this.facture);
      const heures = this.facture.estimatedDuration.totalHours;
      this.lignesFacture.push({
        description: `Durée de transport`,
        quantite: heures,
        prixUnitaire: prixUnitaire,
        total: prixUnitaire * heures
      });
    }
  }

  getTarifUnitaire(type: string, facture: any, distance?: any): number {
    if (!this.dataSource || this.dataSource.length === 0) return 0;

    let tarif: any;

    switch (type) {
      case 'Distance':
        tarif = this.dataSource.find(t =>
          t.criterionType === 'Distance' &&
          facture.distanceTotal >= t.minValue &&
          facture.distanceTotal <= t.maxValue
        );
        return tarif ? tarif.price : 0;

      case 'Article':
        tarif = this.dataSource.find(t =>
          t.criterionType === 'Article' &&
          t.articleId === facture.articleId &&
          facture.nbArticle >= t.minValue &&
          facture.nbArticle <= t.maxValue
        );
        return tarif ? tarif.price : 0;

      case 'Poids':
        tarif = this.dataSource.find(t =>
          t.criterionType === 'Poids' &&
          facture.poids >= t.minValue &&
          facture.poids <= t.maxValue
        );
        return tarif ? tarif.price : 0;

      case 'Heur':
        tarif = this.dataSource.find(t =>
          t.criterionType === 'Heur' &&
          facture.estimatedDuration.totalHours >= t.minValue &&
          facture.estimatedDuration.totalHours <= t.maxValue
        );
        return tarif ? tarif.price : 0;

      case 'Autre':
        tarif = this.dataSource.find(t =>
          t.criterionType === 'Autre' &&
          facture.autreValueInt >= t.minValue &&
          facture.autreValueInt <= t.maxValue
        );
        return tarif ? tarif.price : 0;

      default:
        return 0;
    }
  }

  async genererPDF(): Promise<Blob> {
    const factureElement = document.getElementById('facture-a-imprimer');
    
    if (!factureElement) {
      throw new Error('Élément facture introuvable');
    }

    // Utiliser html2canvas pour capturer le contenu
    const canvas = await html2canvas(factureElement, {
      scale: 2, // Meilleure qualité
      useCORS: true,
      logging: false
    });

    // Convertir le canvas en blob
    return new Promise<Blob>((resolve) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        }
      }, 'application/pdf');
    });
  }

  // Modifier la méthode onFermer pour retourner le PDF
  async onFermer() {
    try {
      const pdfBlob = await this.genererPDF();
      this.dialogRef.close({
        facture: this.facture,
        pdf: pdfBlob,
        generatePdf: true // Indiquer au parent de générer le PDF
      });
    } catch (error) {
      console.error('Erreur génération PDF', error);
      this.dialogRef.close(this.facture);
    }
  }
  isLoading = false;
  async onEnregistrer() {
     
    this.isLoading = true;
    console.log("debut generation de facture")
    try {
      // Générer le PDF
      const pdfBlob = await this.genererPDF();
      
      // Enregistrer la facture PDF
      await this.enregistrerFacturePDF(this.facture.id, pdfBlob, this.facture.numeroFacture);
      
      // Afficher un message de succès
      this.snackBar.open('Facture enregistrée avec succès', 'Fermer', {
        duration: 3000
      });
      
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la facture', error);
      // this.snackBar.open('Erreur lors de l\'enregistrement de la facture', 'Fermer', {
      //   duration: 5000
      // });
    } finally {
      this.isLoading = false;
    }
  }

  enregistrerFacturePDF(feuilleId: number, pdfBlob: Blob, numeroFacture: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.feuilleRouteService.enregistrerFacturePDF(feuilleId, pdfBlob, numeroFacture).subscribe({
        next: (response) => {
          console.log('PDF enregistré avec succès', response);
          resolve(response);
        },
        error: (err) => {
          console.error('Erreur enregistrement PDF', err);
          reject(err);
        }
      });
    });
  }

  // Nouvelle méthode pour enregistrer la facture
  // async onEnregistrer() {
  //   try {
  //     // Générer le PDF
  //     const pdfBlob = await this.genererPDF();
      
  //     // Enregistrer la facture PDF
  //     this.enregistrerFacturePDF(this.facture.id, pdfBlob, this.facture.numeroFacture);
      
  //     // Afficher un message de succès
  //     this.snackBar.open('Facture enregistrée avec succès', 'Fermer', {
  //       duration: 3000
  //     });
      
  //   } catch (error) {
  //     console.error('Erreur lors de l\'enregistrement de la facture', error);
  //     this.snackBar.open('Erreur lors de l\'enregistrement de la facture', 'Fermer', {
  //       duration: 5000
  //     });
  //   }
  // }

  // enregistrerFacturePDF(feuilleId: number, pdfBlob: Blob, numeroFacture: string): void {
  //   // Créer un FormData pour envoyer le fichier
  //   const formData = new FormData();
  //   formData.append('file', pdfBlob, `facture_${numeroFacture}.pdf`);
  //   formData.append('feuilleId', feuilleId.toString());
  //   formData.append('numeroFacture', numeroFacture);
  
  //   // Appeler le service pour enregistrer le PDF
  //   this.feuilleRouteService.enregistrerFacturePDF(formData).subscribe({
  //     next: (response) => {
  //       console.log('PDF enregistré avec succès', response);
  //       this.snackBar.open('Facture enregistrée avec succès', 'Fermer', {
  //         duration: 3000
  //       });
  //     },
  //     error: (err) => {
  //       console.error('Erreur enregistrement PDF', err);
  //       this.snackBar.open('Erreur lors de l\'enregistrement de la facture', 'Fermer', {
  //         duration: 5000
  //       });
  //     }
  //   });
  // }
  // isLoading = false;
  // async onEnregistrer2() {
  //   this.isLoading = true; // Activer le chargement
  //   try {
  //     // Générer le PDF
  //     const pdfBlob = await this.genererPDF();
      
  //     // Enregistrer la facture PDF
  //     await this.enregistrerFacturePDF(this.facture.id, pdfBlob, this.facture.numeroFacture);
      
  //     // Afficher un message de succès
  //     this.snackBar.open('Facture enregistrée avec succès', 'Fermer', {
  //       duration: 3000
  //     });
      
  //   } catch (error) {
  //     console.error('Erreur lors de l\'enregistrement de la facture', error);
  //     this.snackBar.open('Erreur lors de l\'enregistrement de la facture', 'Fermer', {
  //       duration: 5000
  //     });
  //   } finally {
  //     this.isLoading = false; // Désactiver le chargement
  //   }
  // }
  // enregistrerFacturePDF(feuilleId: number, pdfBlob: Blob, numeroFacture: string): Promise<any> {
  //   return new Promise((resolve, reject) => {
  //     // Créer un FormData pour envoyer le fichier
  //     const formData = new FormData();
  //     formData.append('file', pdfBlob, `facture_${numeroFacture}.pdf`);
  //     formData.append('numeroFacture', numeroFacture);
      
  //     // Note: J'ai retiré 'feuilleId' car il est déjà dans l'URL
  //     // Si votre API attend feuilleId dans le FormData, gardez-le
  //     // formData.append('feuilleId', feuilleId.toString());

  //     // Appeler le service pour enregistrer le PDF
  //     this.feuilleRouteService.enregistrerFacturePDF(formData).subscribe({
  //       next: (response) => {
  //         console.log('PDF enregistré avec succès', response);
  //         resolve(response);
  //       },
  //       error: (err) => {
  //         console.error('Erreur enregistrement PDF', err);
  //         reject(err);
  //       }
  //     });
  //   });
  // }

}