import { Component } from '@angular/core';
import { FilialesService } from '../Services/filiales.service';
import { ArticleService } from '../Services/article.service';
import { CommandeService } from '../Services/commande.service';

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
   constructor(private filialService:FilialesService ,private articleService: ArticleService,private orderService: CommandeService) {}

 ngOnInit() {
  this.articleService.getArticles().subscribe(data => this.articles = data);
  console.log("fil",this.filiales)
  this.filialService.getFilialeslocal().subscribe(data => this.filiales = data);
}
  selectedType: 'Quotidienne' | 'jour-meme' | null = null;

  selectCommandType(type: 'Quotidienne' | 'jour-meme') {
    this.selectedType = type;
  }

  typeCommande = '';
  choixArticleOuPoids: 'poids' | 'details' = 'poids';
  frequence = '';
  today = new Date().toISOString().split('T')[0];

  getArticleName(id: string) {
    const article = this.articles.find(a => a.id === id);
    return article ? article.name : '';
  }
  
  getFilialeName(id: string) {
    const filiale = this.filiales.find(f => f.filialeid === id);
    return filiale ? filiale.filialName : '';
  }
  

  handleInputChange(field: string, value: string) {
    this.formData = { ...this.formData, [field]: value };
  }
  formData = {
    destinationBranchId: '',
    originBranchId: '25dbe520-6e18-4412-5c53-08dd7200841e', // pour tests
    articleId: '',
    nbArticles: '',
    poids: '',
    description: '',
    typeCommande: 'quotidienne',
    frequence: ''
  };

  handleSubmit() {
    const orderPayload = {
      vehicleId: null, // pas de véhicule à la création
      TypeCommande: this.formData.typeCommande,
      frequence: this.formData.frequence,
      description: this.formData.description,
      originBranchId: '25dbe520-6e18-4412-5c53-08dd7200841e', // à mettre selon ton contexte
      destinationBranchId: this.formData.destinationBranchId,
      articleId: this.formData.articleId || null,
      nbArticle: this.formData.nbArticles ? Number(this.formData.nbArticles) : null,
      poids: this.formData.poids ? Number(this.formData.poids) : null,
      dateCeation: new Date().toISOString()
    };
    this.orderService.addCommande(orderPayload).subscribe({
      next: (res) => {
        console.log('Commande créée:', orderPayload);
        alert('Commande créée avec succès !');
      },
      error: (err) => {
        console.error('Erreur création commande:', err);
        alert('Erreur lors de la création');
      }
    });
  }
}
