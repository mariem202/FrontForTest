import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RoleService } from 'src/app/Services/role.service';

@Component({
  selector: 'app-role-dialog',
  templateUrl: './role-dialog.component.html',
  styleUrls: ['./role-dialog.component.scss']
})
export class RoleDialogComponent {
  form: FormGroup;
  mode: 'create' | 'edit';
  groupedPermissions: Record<string, Permission[]>;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<RoleDialogComponent>,
    private roleService: RoleService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.mode = data.mode;
    this.groupedPermissions = data.groupedPermissions;

    this.form = this.fb.group({
      name: [data.role?.name || '', Validators.required],
      description: [data.role?.description || ''],
    });
  }
  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
  onPermissionChange(permissionId: string, event: any): void {
    const permissions = this.form.get('permissions')?.value;
    if (event.checked) {
      this.form.get('permissions')?.setValue([...permissions, permissionId]);
    } else {
      this.form.get('permissions')?.setValue(permissions.filter((p: string) => p !== permissionId));
    }
  }

  save(): void {
    const role=this.form.value
    
    if (this.form.valid) {
      console.log('role a ajouter :',role)
      this.roleService.addRole(role).subscribe({
        next: () => {
          //this.successMessage = 'Voiture ajoutée avec succès';
          this.dialogRef.close(true);
        },
        error: () => ('Erreur lors de l\'ajout')
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}