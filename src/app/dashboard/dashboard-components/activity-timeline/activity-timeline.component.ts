import { Component, OnInit } from '@angular/core';
import { Activity, activities } from './activity-timeline-data';
import { DemoMaterialModule } from 'src/app/demo-material-module';
import { NgFor, NgIf } from '@angular/common';
import { AuthService } from 'src/app/Services/auth.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-activity-timeline',
  standalone: true,
  imports: [DemoMaterialModule, NgIf, NgFor,ReactiveFormsModule,FormsModule],
  templateUrl: './activity-timeline.component.html'
})
export class ActivityTimelineComponent implements OnInit {

  activityData: Activity[];
  user: any;
  userId:any;
  userForm: FormGroup;

  constructor(private authService: AuthService ,private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]]
    });

    this.activityData = activities;
  }
  

  ngOnInit(): void {
    this.user = this.authService.getUser();
    console.log("User connecté: id ", this.user.sub);
    this.userId = this.user.sub;
    
    this.authService.getUserInformation(this.userId).subscribe({
      next: (data) => {
        this.user = data;
        console.log("User connecté:", this.user);
        
        // Pré-remplir le formulaire avec les données de l'utilisateur
        this.userForm.patchValue({
          name: this.user.name || '',
          email: this.user.email || '',
          telephone: this.user.telephone || ''
        });
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de l'utilisateur", err);
      }
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      // Préparer les données pour l'update (uniquement les champs modifiables)
      const updatedUser = {
        id: this.userId,
        name: this.userForm.value.name,
        email: this.userForm.value.email,
        telephone: this.userForm.value.telephone,
        // Garder les autres champs inchangés
        password: this.user.password,
        roleId: this.user.roleId
      };

      console.log('Données à envoyer:', updatedUser);

      this.authService.updateUser(this.userId, updatedUser).subscribe({
        next: (response) => {
          console.log('Utilisateur mis à jour:', response);
          alert('Profil mis à jour avec succès!');
          // Actualiser les données utilisateur
          this.user = response;
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour:', error);
          alert('Erreur lors de la mise à jour du profil');
        }
      });
    }
  }


}
