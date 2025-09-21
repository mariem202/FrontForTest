import { NgFor } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexStroke,
  ApexXAxis,
  ApexFill,
  ApexTooltip,
  ApexGrid,
  NgApexchartsModule,
  ApexMarkers
} from "ng-apexcharts";
import { DemoMaterialModule } from "src/app/demo-material-module";
import { StatsService } from "src/app/Services/stats.service";
import { User8serviceService } from "src/app/Services/user8service.service";

// export interface ChartOptions {
//   series: ApexAxisChartSeries | any;
//   chart: ApexChart | any;
//   dataLabels: ApexDataLabels | any;
//   plotOptions: ApexPlotOptions | any;
//   yaxis: ApexYAxis | any;
//   xaxis: ApexXAxis | any;
//   fill: ApexFill | any;
//   tooltip: ApexTooltip | any;
//   stroke: ApexStroke | any;
//   legend: ApexLegend | any;
//   grid: ApexGrid | any;
// }

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  colors: string[];
  yaxis: ApexYAxis;
  grid: ApexGrid;
  tooltip: ApexTooltip;
};

@Component({
  selector: "app-sales-overview",
  standalone: true,
  imports: [NgApexchartsModule, DemoMaterialModule,ReactiveFormsModule,FormsModule,MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,NgFor],
  templateUrl: "./sales-overview.component.html"
})
export class SalesOverviewComponent implements OnInit {
  @ViewChild("chart") chart: ChartComponent = Object.create(null);
  // public chartOptions!: Partial<ChartOptions>;

  /*constructor() {
    // this.chartOptions = {
    //   series: [
    //     {
    //       name: "Pixel",
    //       data: [44, 55, 57, 56, 61, 58],
    //     },
    //     {
    //       name: "Ample",
    //       data: [76, 85, 101, 98, 87, 105],
    //     },
    //   ],
    //   chart: {
    //     type: "bar",
    //     fontFamily: "Poppins,sans-serif",
    //     height: 320,
    //   },
    //   grid: {
    //     borderColor: "rgba(0,0,0,.2)",
    //     strokeDashArray: 3,
    //   },
    //   plotOptions: {
    //     bar: {
    //       horizontal: false,
    //       columnWidth: "30%",
    //     },
    //   },
    //   dataLabels: {
    //     enabled: false,
    //   },
    //   stroke: {
    //     show: true,
    //     width: 2,
    //     colors: ["transparent"],
    //   },
    //   xaxis: {
    //     categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    //   },

    //   legend: {
    //     show: false,
    //   },
    //   fill: {
    //     colors: ["#26c6da", "#1e88e5"],
    //     opacity: 1,
    //   },
    //   tooltip: {
    //     theme: "dark",
    //   },
    // };
  }*/


    form!: FormGroup;
    years: number[] = [];
    transporteurs: any[] = [];
    chartOptions: ChartOptions;
    currentYear = new Date().getFullYear();
    constructor(private fb: FormBuilder, private transportService: User8serviceService , private FRService : StatsService) {
      // Dans le constructor, modifiez les options du chart
this.chartOptions = {
  series: [{ name: "Distance totale (km)", data: [] }],
  chart: { 
    type: "line", 
    height: 400, // Augmentez la hauteur
    width: '100%', // Prend toute la largeur
    toolbar: { 
      show: true,
      tools: {
        download: true,
        selection: true,
        zoom: true,
        zoomin: true,
        zoomout: true,
        pan: true,
        reset: true
      }
    } 
  },
  stroke: { 
    curve: "smooth", 
    width: 3,
    colors: ["#1E88E5"]
  },
  dataLabels: { 
    enabled: false 
  },
  markers: { 
    size: 5,
    colors: ["#1E88E5"],
    strokeColors: '#fff',
    strokeWidth: 2,
    hover: {
      size: 7
    }
  },
  colors: ["#1E88E5"],
  xaxis: { 
    categories: [], 
    title: { text: "Mois" },
    labels: {
      style: {
        colors: '#666',
        fontSize: '12px'
      }
    }
  },
  yaxis: { 
    title: { text: "Distance (km)" },
    labels: {
      formatter: (value: number) => {
        return value.toFixed(0) + ' km'; // Formatage des valeurs Y
      },
      style: {
        colors: '#666',
        fontSize: '12px'
      }
    }
  },
  grid: { 
    strokeDashArray: 4,
    borderColor: '#f1f1f1'
  },
  tooltip: { 
    theme: "dark",
    y: {
      formatter: (value: number) => {
        return value.toFixed(2) + ' km'; // Formatage tooltip
      }
    }
  }
};

       // Initialiser le formulaire avec deux contrôles : year et transporteur
       this.form = this.fb.group({
        year: [this.currentYear],
        transporteurId: [''] // valeur par défaut vide
      });
    }
  
    ngOnInit(): void {
      console.log("current ",this.currentYear)
      for (let i = this.currentYear; i >= this.currentYear - 5; i--) {
        this.years.push(i);
        console.log("i=",i)
      }
      this.loadTransporteurs()
  
      // charger les données du chart à l'initialisation
      this.loadDistanceData();
    }

loadTransporteurs() {
  this.transportService.getlocalusers().subscribe({
    next: res => {
      console.log('Transporteurs chargés :', res); // 👈 Ajoute ça pour voir la réponse
      this.transporteurs = res;
      if (this.transporteurs.length > 0) {
        this.form.patchValue({
          transporteurId: this.transporteurs[0].id
        });
      }
    },
    error: () => ('Erreur lors du chargement des transporteurs')
  });
}
  
loadDistanceData() {
  const year = this.form.value.year;
  const transporteurId = this.form.value.transporteurId;
  
  console.log('Paramètres:', { transporteurId, year }); // Debug
  
  // Vérifiez que transporteurId n'est pas vide
  if (!transporteurId) {
    console.error('Transporteur ID est requis');
    return;
  }

  // CORRECTION: Appel correct avec les paramètres dans le bon ordre
  this.FRService.getDistanceParMois(transporteurId, year)
    .subscribe({
      next: (res) => {
        console.log("Réponse API:", res);
        this.updateChart(res); // Mettez à jour le graphique
      },
      error: (error) => {
        console.error('Erreur API:', error);
        alert('Erreur lors du chargement des données: ' + error.message);
      }
    });
}

updateChart(data: any[]) {
  if (!data || data.length === 0) {
    console.log('Aucune donnée à afficher');
    // Optionnel: Afficher un message quand il n'y a pas de données
    this.chartOptions.series = [{
      name: "Distance totale (km)",
      data: []
    }];
    this.chartOptions.xaxis.categories = [];
    return;
  }
  
  // Transformez les données pour le graphique
  const categories = data.map(item => this.getMonthName(item.mois));
  const seriesData = data.map(item => Number(item.distanceTotale)); // Convertir en number
  
  this.chartOptions = {
    ...this.chartOptions,
    series: [{
      name: "Distance totale (km)",
      data: seriesData
    }],
    xaxis: {
      ...this.chartOptions.xaxis,
      categories: categories
    }
  };
}
  
    getMonthName(month: number): string {
      const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
      return months[month - 1];
    }
}
