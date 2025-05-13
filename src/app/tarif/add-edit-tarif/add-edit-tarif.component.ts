import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ArticleService } from 'src/app/Services/article.service';
import { MethodeService } from 'src/app/Services/methode.service';
import { TarifService } from 'src/app/Services/tarif.service';

@Component({
  selector: 'app-add-edit-tarif',
  templateUrl: './add-edit-tarif.component.html',
  styleUrls: ['./add-edit-tarif.component.scss']
})
export class AddEditTarifComponent {
  tarifForm: FormGroup;
  methods: any[] = [];
  articles: any[] = [];
  critere : any[] = [];

  showArticleField = false;

   constructor(
    private fb: FormBuilder,
    private methodService: MethodeService,
    private tarifService: TarifService,
    private articleService: ArticleService,
    public dialogRef: MatDialogRef<AddEditTarifComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.tarifForm = this.fb.group({
      methodId: ['', Validators.required],
      isArticle: [false],
      articleId: [null],
      criterionType: ['', Validators.required],
      minValue: [0, [Validators.required, Validators.min(0)]],
      maxValue: [10, [Validators.required, Validators.min(0)]],
      price: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadMethods();
    this.loadArticles();
    this.loadCritére();

    if (this.data?.tarif) {
      this.patchFormValues();
    }
  }
loadCritére(): void {
    this.methodService.getArticles().subscribe(criteres => {
      this.critere = criteres;
    });
  }
  loadMethods(): void {
    this.methodService.getMethodes().subscribe(methods => {
      this.methods = methods;
    });
  }

  loadArticles(): void {
    this.articleService.getArticles().subscribe(articles => {
      this.articles = articles;
    });
  }

  patchFormValues(): void {
    const tarif = this.data.tarif;
    this.showArticleField = !!tarif.nameArticle;
    
    this.tarifForm.patchValue({
      methodId: tarif.methodId,
      isArticle: this.showArticleField,
      articleId: tarif.articleId,
      criterionType: tarif.criterionType,
      minValue: tarif.minValue,
      maxValue: tarif.maxValue,
      price: tarif.price
    });
  }

  onIsArticleChange(): void {
    this.showArticleField = this.tarifForm.get('isArticle')?.value;
    if (!this.showArticleField) {
      this.tarifForm.get('articleId')?.setValue(null);
    }
  }

  onSubmit(): void {
    if (this.tarifForm.invalid) return;

    const formValue = this.tarifForm.value;
    const tarifData = {
     // nameMethode: this.methods.find(m => m.id === formValue.methodId)?.name,
      paymentMethodId: formValue.methodId,
      articleId: formValue.articleId,
      criterionType: formValue.criterionType,
      minValue: formValue.minValue,
      maxValue: formValue.maxValue,
      price: formValue.price
    };
    console.log('tarif ',tarifData)

     this.tarifService.addTarif(tarifData).subscribe({
        next: () => {
          console.log('Filiale ajoutée avec succès !');
          this.dialogRef.close(true); // Fermer la boîte de dialogue et rafraîchir la liste
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de la filiale:', error);
        }
      });
    this.dialogRef.close(tarifData);
  }
}
