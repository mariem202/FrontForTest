import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-assign-role-dialog',
  templateUrl: './assign-role-dialog.component.html',
  styleUrls: ['./assign-role-dialog.component.scss']
})
export class AssignRoleDialogComponent {
  selectedRole: string;

  constructor(
    public dialogRef: MatDialogRef<AssignRoleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.selectedRole = data.user.role;
  }

  save(): void {
    this.dialogRef.close(this.selectedRole);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
