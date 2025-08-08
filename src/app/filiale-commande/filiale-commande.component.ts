import { Component } from '@angular/core';
import { FilialesService } from '../Services/filiales.service';
import { ArticleService } from '../Services/article.service';

@Component({
  selector: 'app-filiale-commande',
  templateUrl: './filiale-commande.component.html',
  styleUrls: ['./filiale-commande.component.scss']
})
export class FilialeCommandeComponent {
  selectedFiliale: any;  // ou un type spécifique si tu sais, par exemple : string ou Filiale
  selectedArticle: any;
  articles: any[] = [];
 filiales: any[] = [];
   constructor(private filialService:FilialesService ,private articleService: ArticleService) {}

 ngOnInit() {
  this.articleService.getArticles().subscribe(data => this.articles = data);
  console.log("fil",this.filiales)
  this.filialService.getFilialeslocal().subscribe(data => this.filiales = data);
}
  selectedType: 'cotidienne' | 'jour-meme' | null = null;

  selectCommandType(type: 'cotidienne' | 'jour-meme') {
    this.selectedType = type;
  }

  typeCommande = '';
  choixArticleOuPoids: 'poids' | 'details' = 'poids';
  frequence = '';
  today = new Date().toISOString().split('T')[0];

  formData = {
    destination: '',
    dateDepart: '',
    article: '',
    nbArticles: '',
    poids: '',
    description: '',
    typeCommande: '',
    frequence: ''
  };

  handleInputChange(field: string, value: string) {
    this.formData = { ...this.formData, [field]: value };
  }

  handleSubmit() {
    console.log("Commande soumise:", {
      ...this.formData,
      choix: this.choixArticleOuPoids,
    });
    alert("Commande créée avec succès !");
  }
}
