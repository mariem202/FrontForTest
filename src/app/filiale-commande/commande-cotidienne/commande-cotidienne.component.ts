import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArticleService } from 'src/app/Services/article.service';

@Component({
  selector: 'app-commande-cotidienne',
  templateUrl: './commande-cotidienne.component.html',
  styleUrls: ['./commande-cotidienne.component.scss']
})
export class CommandeCotidienneComponent {
    // Ajouter ces propriétés
    commandType: 'article' | 'poids' = 'article';
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  
  mockDistances = [
    { id: '1', name: 'Distance A', description: 'Tunis - Sousse' },
    { id: '2', name: 'Distance B', description: 'Tunis - Sfax' },
    { id: '3', name: 'Distance C', description: 'Sousse - Monastir' }
  ];

 

  constructor(private _formBuilder: FormBuilder, private   articleService : ArticleService) {
    this.firstFormGroup = this._formBuilder.group({
      frequence: ['quotidien', Validators.required],
      joursLivraison: [[]],
      selectedDistances: [[], Validators.required] // Pour sélection multiple
    });

    this.secondFormGroup = this._formBuilder.group({
      commandType: ['article', Validators.required],
      selectedArticle: [null],
      articleQuantity: [1, [Validators.min(1)]],
      poids: [null, [Validators.min(0.1)]]
    });

    // Gestion du changement de type
    this.secondFormGroup.get('commandType')?.valueChanges.subscribe(type => {
      this.updateValidators(type);
    });
  }
  ngOnInit(): void {
   // this.loadFiliales();
    this.loadArticles();
    
  }
  private updateValidators(type: 'article' | 'poids') {
    const articleCtrl = this.secondFormGroup.get('selectedArticle');
    const qtyCtrl = this.secondFormGroup.get('articleQuantity');
    const poidsCtrl = this.secondFormGroup.get('poids');

    if (type === 'article') {
      articleCtrl?.setValidators([Validators.required]);
      qtyCtrl?.setValidators([Validators.required, Validators.min(1)]);
      poidsCtrl?.clearValidators();
    } else {
      articleCtrl?.clearValidators();
      qtyCtrl?.clearValidators();
      poidsCtrl?.setValidators([Validators.required, Validators.min(0.1)]);
    }

    articleCtrl?.updateValueAndValidity();
    qtyCtrl?.updateValueAndValidity();
    poidsCtrl?.updateValueAndValidity();
  }

  get frequenceValue() {
    return this.firstFormGroup?.get('frequence')?.value;
  }

  submitCommand() {
    if (this.firstFormGroup.invalid || this.secondFormGroup.invalid) {
      return;
    }
    
    const commandData = {
      ...this.firstFormGroup.value,
      ...this.secondFormGroup.value
    };
    
    console.log('Commande soumise:', commandData);
    alert('Commande cotidienne créée');
  }
  getDistanceName(distanceId: string): string {
    const distance = this.mockDistances.find(d => d.id === distanceId);
    return distance ? `${distance.name} (${distance.description})` : 'Inconnue';
  }
  
  getArticleName(articleId: string): string {
    const article = this.articles.find(a => a.id === articleId);
    return article ? article.name : 'Aucun article sélectionné';
  }
  articles:any[]=[]
  loadArticles(): void {
    console.log('Data reçue:')
    this.articleService.getArticles().subscribe({
      next: (data) => {
        console.log('Data reçue:',data)
        this.articles = data;
        console.log("data ",this.articles)
      },
      error: (err) => console.error('Erreur chargement articles', err)
    });
  }
  
  getSelectedDays(): string {
    const jours = this.firstFormGroup?.get('joursLivraison')?.value;
    if (!jours || jours.length === 0) return 'Aucun jour sélectionné';
    
    const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
    return jours.map((day: string) => dayNames[parseInt(day) - 1]).join(', ');
  }
}
