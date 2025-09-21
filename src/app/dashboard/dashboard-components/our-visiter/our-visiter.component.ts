import { CommonModule } from "@angular/common";
import { Component, ViewChild } from "@angular/core";
import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexLegend,
  ApexTooltip,
  ApexNonAxisChartSeries,
  ApexResponsive,
  NgApexchartsModule,
} from "ng-apexcharts";
import { DemoMaterialModule } from "src/app/demo-material-module";
import { StatsService } from "src/app/Services/stats.service";

/*export interface VisitorChartOptions {
  series: ApexNonAxisChartSeries | any;
  chart: ApexChart | any;
  responsive: ApexResponsive[] | any;
  labels: any;
  tooltip: ApexTooltip | any;
  legend: ApexLegend | any;
  colors: string[] | any;
  stroke: any;
  dataLabels: ApexDataLabels | any;
  plotOptions: ApexPlotOptions | any;
}*/
export interface VisitorChartOptions {
  series: number[];
  chart: any;
  labels: string[];
  colors: string[];
  plotOptions: any;
  tooltip: any;
  dataLabels: any;
  stroke: any;
  legend: any;
  responsive: any[];
}


@Component({
  selector: "app-our-visiter",
  standalone: true,
  imports: [NgApexchartsModule, DemoMaterialModule, CommonModule],
  templateUrl: "./our-visiter.component.html"
})
export class OurVisiterComponent {
  @ViewChild("visitor-chart") chart2!: ChartComponent;
  public VisitorChartOptions: Partial<VisitorChartOptions>;

  constructor(private statsService: StatsService) {
    this.VisitorChartOptions = {
      series: [], // ⚡ vide au début
      chart: {
        type: "donut",
        fontFamily: "Poppins,sans-serif",
        height: 253,
      },
      plotOptions: {
        pie: {
          donut: {
            size: "80px",
          },
        },
      },
      tooltip: {
        fillSeriesColor: false,
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: 0,
      },
      legend: {
        show: false,
      },
      labels: ["Validées", "En cours", "Rejetées"], // ⚡ adapter aux stats
      colors: ["#1e88e5", "#26c6da", "#F28B82"], // couleurs adaptées
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              width: 200,
            },
          },
        },
      ],
    };
  }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.statsService.getRouteStats().subscribe((stats: RouteStats) => {
      this.VisitorChartOptions = {
        ...this.VisitorChartOptions,
        series: [stats.validated, stats.inProgress, stats.rejected], // ⚡ injection des données dynamiques
      };
    });
  }

}




export interface RouteStats {
  validated: number;
  inProgress: number;
  rejected: number;
}