import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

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
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.mode = data.mode;
    this.groupedPermissions = data.groupedPermissions;

    this.form = this.fb.group({
      name: [data.role?.name || '', Validators.required],
      description: [data.role?.description || ''],
      permissions: [data.role?.permissions || []]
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
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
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