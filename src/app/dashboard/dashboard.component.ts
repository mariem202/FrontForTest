import { Component, AfterViewInit } from '@angular/core';
import { SalesOverviewComponent } from './dashboard-components/sales-overview/sales-overview.component';
import { OurVisiterComponent } from './dashboard-components/our-visiter/our-visiter.component';
import { ProfileComponent } from './dashboard-components/profile/profile.component';
import { ContactsComponent } from './dashboard-components/contacts/contacts.component';
import { ActivityTimelineComponent } from './dashboard-components/activity-timeline/activity-timeline.component';
import { CommonModule } from '@angular/common';
import { StatsService } from '../Services/stats.service';
import { DistanceStatComponent } from './dashboard-components/distance-stat/distance-stat.component';

@Component({
	selector: 'app-dashboard',
	standalone: true,
	imports: [SalesOverviewComponent, OurVisiterComponent, ProfileComponent, ContactsComponent, ActivityTimelineComponent,CommonModule],
	templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements AfterViewInit {

	ngAfterViewInit() { }
	categoriesCount: number = 0;        // nombre total de catégories
  selectedMonth: number = new Date().getMonth() + 1; // par défaut mois actuel
  selectedYear: number = new Date().getFullYear();
  mostUsedCategory: any = null;
  totalUsers: number = 0;
  activeUsers: number = 0;
  activePercentage: number = 0;

  activeUsersCount = 0;
  totalUsersCount = 0;
  activeUsersPercentage = 0;
  activeTransportersCount = 0;
  constructor(private statsService: StatsService) { }

  ngOnInit(): void {
	this.loadCategories();
    this.loadMostUsedCategory();
    this.loadUsersStats()
  }

  loadCategories() {
    this.statsService.getCategories().subscribe(res => {
      this.categoriesCount = res.length;
    });
  }

  loadMostUsedCategory() {
    this.statsService.getMostUsedCategory(this.selectedMonth, this.selectedYear)
      .subscribe(res => {
        this.mostUsedCategory = res;
      });
  }

  loadUsersStats() {
    this.statsService.getlocalusers().subscribe(activeUsers => {
      this.activeUsersCount = activeUsers.length;
      console.log('user actif',activeUsers)
      // compter transporteurs actifs
      this.activeTransportersCount = activeUsers.filter(u => u.role === 'Transporteur').length;

      this.statsService.getusers().subscribe(allUsers => {
        // si le back renvoie null → valeur par défaut = 30
        this.totalUsersCount = allUsers ? allUsers.length : 30;
        console.log('user actif',this.totalUsersCount)
        this.activeUsersPercentage = Math.round(
          (this.activeUsersCount / this.totalUsersCount) * 100
        );
      });
    });
  }

  // Méthode appelée quand l'utilisateur change le mois ou l'année
  onDateChange() {
    this.loadMostUsedCategory();
  }
  onMonthChange(event: any) {
	const [year, month] = event.target.value.split('-').map(Number);
	this.selectedYear = year;
	this.selectedMonth = month;
	this.onDateChange(); // recharge la catégorie la plus utilisée
  }
  

}

export interface MostUsedCategory {
	categorie: string;
	count: number;
  }