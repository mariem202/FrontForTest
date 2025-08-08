import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { RoleDialogComponent } from './role-dialog/role-dialog.component';
import { AssignRoleDialogComponent } from './assign-role-dialog/assign-role-dialog.component';

@Component({
  selector: 'app-gestion-role',
  templateUrl: './gestion-role.component.html',
  styleUrls: ['./gestion-role.component.scss']
})
export class GestionRoleComponent {
  activeTabIndex = 0; 
  
  roles: Role[] = [
    {
      id: '1',
      name: 'Administrateur',
      description: 'Accès complet au système',
      permissions: ['users.create', 'users.read', 'users.update', 'users.delete', 'vehicles.manage', 'routes.manage', 'reports.view'],
      userCount: 2,
      createdAt: '2024-01-15',
      status: 'active'
    },
    // ... autres rôles
  ];

  users: User[] = [
    { id: '1', name: 'Jean Dupont', email: 'jean.dupont@transport.com', role: 'Administrateur', status: 'active' },
    // ... autres utilisateurs
  ];

  permissions: Permission[] = [
    {
      id: 'users.create',
      name: 'Créer des utilisateurs',
      description: 'Permet de créer de nouveaux utilisateurs',
      category: 'Utilisateurs'
    },
    // ... autres permissions
  ];

  constructor(private fb: FormBuilder, private dialog: MatDialog) {}

  get groupedPermissions() {
    return this.permissions.reduce((acc, permission) => {
      if (!acc[permission.category]) {
        acc[permission.category] = [];
      }
      acc[permission.category].push(permission);
      return acc;
    }, {} as Record<string, Permission[]>);
  }

  openCreateRoleDialog(): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '800px',
      data: { 
        mode: 'create',
        permissions: this.permissions,
        groupedPermissions: this.groupedPermissions
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newRole: Role = {
          id: Date.now().toString(),
          name: result.name,
          description: result.description,
          permissions: result.permissions,
          userCount: 0,
          createdAt: new Date().toISOString().split('T')[0],
          status: 'active'
        };
        this.roles = [...this.roles, newRole];
      }
    });
  }

  openEditRoleDialog(role: Role): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '800px',
      data: { 
        mode: 'edit',
        role: {...role},
        permissions: this.permissions,
        groupedPermissions: this.groupedPermissions
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.roles = this.roles.map(r => r.id === role.id ? {...result} : r);
      }
    });
  }

  deleteRole(roleId: string): void {
    this.roles = this.roles.filter(role => role.id !== roleId);
  }

  openAssignRoleDialog(user: User): void {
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
interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  createdAt: string;
  status: 'active' | 'inactive';
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

