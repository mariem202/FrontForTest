import { Component, OnInit } from '@angular/core';
import { DemoMaterialModule } from 'src/app/demo-material-module';
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [DemoMaterialModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  user: any;
  userId:any;
  

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();
    console.log("User connecté: id ", this.user.sub);
    this.userId = this.user.sub
    this.authService.getUserInformation(this.userId).subscribe({
      next: (data) => {
        this.user = data;
        console.log("User connecté:", this.user);
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de l'utilisateur", err);
      }
    });
  }

}
