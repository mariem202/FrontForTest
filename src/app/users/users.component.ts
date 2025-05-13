import { Component, ViewChild } from '@angular/core';
import { DemoMaterialModule } from '../demo-material-module';
import { CommonModule, DatePipe, NgFor } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { UsersService } from '../users.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { Puuser } from '../puuser';

@Component({
  selector: 'app-users',
    templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent {
users: any[] = [];
  currentPage: number = 1;
  pageSize: number = 10;
  totalUsers: number = 0;

  constructor(private userService: UsersService) {}

  ngOnInit() {
    this.loadUsers();
  }

  // loadUsers(page: number = 1) {
  //   this.userService.getUsers(page, this.pageSize).subscribe(response => {
  //     this.users = response.data; // Adjust based on your API response
  //     this.totalUsers = response.total; // Adjust based on your API response
  //   });
  // }

  // onPageChange(page: number) {
  //   this.currentPage = page;
  //   this.loadUsers(page);
  // }
    // Méthode pour convertir bexpert en chaîne lisible
  getUserStatus(bexpert: number): string {
    return bexpert === 0 ? 'Activé' : 'Non activé';
  }

loadUsers(): void {
    this.userService.getUsers().subscribe((data) => {
      this.users = data;
    });
  }
activateUser(id: number): void {
    this.userService.activateUser(id).subscribe(() => {
      this.loadUsers(); // Recharge la liste des utilisateurs après activation
    });
  }

  deactivateUser(id: number): void {
    this.userService.deactivateUser(id).subscribe(() => {
      this.loadUsers(); // Recharge la liste des utilisateurs après désactivation
    });
  }

  
 

}
