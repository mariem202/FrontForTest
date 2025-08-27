import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { RoleDialogComponent } from './role-dialog/role-dialog.component';
import { AssignRoleDialogComponent } from './assign-role-dialog/assign-role-dialog.component';
import { RoleService } from '../Services/role.service';
import { User8serviceService } from '../Services/user8service.service';

@Component({
  selector: 'app-gestion-role',
  templateUrl: './gestion-role.component.html',
  styleUrls: ['./gestion-role.component.scss']
})
export class GestionRoleComponent {
  activeTabIndex = 0; 
  
  // roles: any[] = [
  //   {
  //     id: '1',
  //     name: 'Administrateur',
  //     description: 'Accès complet au système',
  //     permissions: ['users.create', 'users.read', 'users.update', 'users.delete', 'vehicles.manage', 'routes.manage', 'reports.view'],
  //     userCount: 2,
  //     createdAt: '2024-01-15',
  //     status: 'active'
  //   },
  //   // ... autres rôles
  // ];


  users: any[] =[];

  roles : any[] = [];

  constructor(private fb: FormBuilder, private dialog: MatDialog,private roleService: RoleService ,private userSev: User8serviceService) {}

  ngOnInit(): void {
    this.loadRoles()
    
    this.loadUsers()
    
  }
 loadRoles(): void {
  this.userSev.getlocalusers().subscribe(roles => {
    this.users = roles.map(user => ({
      ...user,
    }));
  });
  
  }

  loadUsers(): void {
    this.roleService.getRoles().subscribe(roles => {
      this.roles = roles.map(role => ({
        ...role,
        userCount: role.users ? role.users.length : 0
      }));
      
    });
    
    
    }

  openCreateRoleDialog(): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '800px',
      data: { 
        mode: 'create',
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      // cas legacy: si le dialog renvoie encore "true", on recharge la liste
      if (result === true) {
        this.loadRoles();
        return;
      }
    });
  }

  openEditRoleDialog(role: any): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '800px',
      data: { 
        mode: 'edit',
        role: {...role},
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.roles = this.roles.map(r => r.id === role.id ? {...result} : r);
      }
    });
  }

  // deleteRole(roleId: string): void {
  //   this.roles = this.roles.filter(role => role.id !== roleId);
  // }

  
  deleteRole(id: string) {
    if (confirm("Voulez-vous vraiment supprimer cette catégorie ?")) {
      this.roleService.deleteRole(id).subscribe({
        next: () => {
          // this.messageService.add({ 
          //   severity: 'success', 
          //   summary: 'Succès', 
          //   detail: 'Catégorie supprimée avec succès !' 
          // });
          this.loadRoles(); // Rafraîchir la liste après suppression
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          // this.messageService.add({ 
          //   severity: 'error', 
          //   summary: 'Erreur', 
          //   detail: 'Échec de la suppression' 
          // });
        }
      });
    }
  }

  openAssignRoleDialog(user: any): void {
    const dialogRef = this.dialog.open(AssignRoleDialogComponent, {
      width: '500px',
      data: {
        user: {...user},
        roles: this.roles
      }
    });

    dialogRef.afterClosed().subscribe(newRole => {
      if (newRole) {
        this.users = this.users.map(u => 
          u.id === user.id ? {...u, role: newRole} : u
        );
      }
    });
  }
}




