import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { User8serviceService } from 'src/app/Services/user8service.service';

@Component({
  selector: 'app-assign-role-dialog',
  templateUrl: './assign-role-dialog.component.html',
  styleUrls: ['./assign-role-dialog.component.scss']
})
export class AssignRoleDialogComponent {
  selectedRole: any;

  constructor(
    public dialogRef: MatDialogRef<AssignRoleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userSev: User8serviceService
  ) {
    this.selectedRole = data.user.role;
  }

  // save(): void {
  //   this.dialogRef.close(this.selectedRole);
  // }

  save() {
    if (!this.selectedRole) return;
    const roleToSend = {
      id: this.selectedRole.id,
      name: this.selectedRole.name,
      description: this.selectedRole.description
    };
console.log('le role envoyer :',roleToSend)

    this.changeUserRole(this.data.user, roleToSend);
    this.dialogRef.close(this.selectedRole);
  }
  // user.component.ts
changeUserRole(user: any, selectedRole: any) {
  console.log("user a chnger ",user)
  console.log("role a chnger ",selectedRole)

  this.userSev.changeUserRole(user.id, selectedRole).subscribe({
    next: (updatedUser) => {
      console.log('Utilisateur mis à jour :', updatedUser);
      user.role = updatedUser.role.name;  // mise à jour locale
    },
    error: (err) => {
      console.error('Erreur lors du changement de rôle', err);
    }
  });
}


  cancel(): void {
    this.dialogRef.close();
  }
}
