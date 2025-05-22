import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { AddFilialeDialogComponentComponent } from 'src/app/activer-filial/add-filiale-dialog-component/add-filiale-dialog-component.component';
import { DistanceService } from 'src/app/Services/distance.service';
import { FilialesService } from 'src/app/Services/filiales.service';

@Component({
  selector: 'app-add-distance',
  templateUrl: './add-distance.component.html',
  styleUrls: ['./add-distance.component.scss']
})
export class AddDistanceComponent {
  @Output() filialeChanged = new EventEmitter<{ from: string, to: string }>();
  @Output() distanceAdded = new EventEmitter<void>();

  filialeForm: FormGroup;
    filiales: any[] = [];

constructor(
    private fb: FormBuilder , private filialeService:FilialesService, private distanceService : DistanceService ,private dialog: MatDialog
  ) {
   this.filialeForm = this.fb.group({
      originBranchId: ['', Validators.required],
      destinationBranchId: ['', Validators.required],
      distanceKm: ['', Validators.required],
      tempsMin: ['', Validators.required],
      transportCost: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.getFiliales();
  }

  getFiliales() {
    this.filialeService.getFilialeslocal().subscribe((data: any[]) => {
      this.filiales = data;
    });
  }
  openAddFilialeDialog(): void {
  const dialogRef = this.dialog.open(AddFilialeDialogComponentComponent, {
    width: '600px', // Ajustez la largeur selon vos besoins
    disableClose: true // Empêche la fermeture en cliquant à l'extérieur
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.getFiliales();
      console.log('La filiale a été ajoutée avec succès');
    }
  });
}

 

  onSubmit() {
  const formValue = this.filialeForm.value;

  // Validation supplémentaire
  if (formValue.originBranchId === formValue.destinationBranchId) {
    alert("Les filiales de départ et d'arrivée doivent être différentes");
    return;
  }

  const payload = {
    originBranchId: formValue.originBranchId.toString(), // Assure que c'est un string
    destinationBranchId: formValue.destinationBranchId.toString(), // Assure que c'est un string
    distanceKm: parseFloat(formValue.distanceKm),
    estimatedDuration: this.convertMinutesToTicks(parseInt(formValue.tempsMin)),
    transportCost: parseFloat(formValue.transportCost)
  };

  console.log("Payload envoyé :", JSON.stringify(payload, null, 2));

  this.distanceService.addDistance(payload).subscribe({
    next: () => {
      alert("Distance ajoutée avec succès !");
      this.filialeForm.reset();
      this.distanceAdded.emit(); 
    },
    error: (err) => {
      console.error("Erreur détaillée:", err);
      if (err.error) {
        console.error("Réponse du serveur:", err.error);
        alert(`Erreur: ${err.error.message || JSON.stringify(err.error)}`);
      } else {
        alert("Erreur lors de l'ajout de la distance");
      }
    }
  });
}

  onCancel() {
    this.filialeForm.reset();
  }
  // onFieldsChange() {
  //   const from = this.filialeForm.value.filialName;
  //   const to = this.filialeForm.value.arrivalName;
  //   console.log("de ",this.filialeForm.value.filialName)
  //   console.log("a ",this.filialeForm.value.arrivalName)
  //   if (from && to) {
  //     this.filialeChanged.emit({ from, to });
  //   }
  // }
  onFieldsChange() {
  const originId = this.filialeForm.value.originBranchId;
  const destinationId = this.filialeForm.value.destinationBranchId;

  const from = this.filiales.find(f => f.filialeid === originId)?.filialName || '';
  const to = this.filiales.find(f => f.filialeid === destinationId)?.filialName || '';

  console.log("de ", from);
  console.log("à ", to);

  if (from && to) {
    this.filialeChanged.emit({ from, to });
  }
}
// convertMinutesToTimeSpan(minutes: number): string {
//   const hours = Math.floor(minutes / 60).toString().padStart(2, '0');
//   const mins = (minutes % 60).toString().padStart(2, '0');
//   return `${hours}:${mins}:00`;
// }
convertMinutesToTicks(minutes: number): any {
  // Convertit les minutes en ticks (1 minute = 600000000 ticks)
  const ticks = minutes * 600000000;
  return { ticks };
}



  updateDistance(distance: number, duration: number) {
    this.filialeForm.patchValue({
      distanceKm: distance.toFixed(2),
      tempsMin: Math.round(duration),
      // tempsMin: this.convertMinutesToTimeSpan(duration)
      
    });
    console.log("dist ici",this.filialeForm)
  }
}
