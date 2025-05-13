import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { MethodeService } from 'src/app/Services/methode.service';

@Component({
  selector: 'app-fields-dialog-component',
  templateUrl: './fields-dialog-component.component.html',
  styleUrls: ['./fields-dialog-component.component.scss']
})
export class FieldsDialogComponentComponent {
constructor(private paymentMethodService: MethodeService,
  @Inject(MAT_DIALOG_DATA) public data: { methodId: string, fields: any[], hasFields: boolean },
  private dialogRef: MatDialogRef<FieldsDialogComponentComponent>
) {}

addFields() {
  const selectedFields = this.data.fields.filter(f => f.selected);

  const payload = selectedFields.map((field, index) => ({
    paymentMethodId: this.data.methodId, // assure-toi que c’est bien transmis dans data
    paymentFieldId: field.id, // ou field.paymentFieldId selon ta structure
    order: index // ou une autre logique si l’ordre est défini différemment
  }));
  console.log("aa",payload)
  const requests = selectedFields.map((field, index) => {
    const payload = {
      paymentMethodId: this.data.methodId,
      paymentFieldId: field.id,  // Assure-toi que c’est bien 'id' ici
      order: index
    };

    // Appelle le service qui envoie chaque objet individuellement
    return this.paymentMethodService.addPaymentMethodFields(payload);
});
forkJoin(requests).subscribe({
    next: () => this.dialogRef.close(true),
    error: err => console.error('Erreur lors de l’ajout :', err)
  });
}

  

}
