import { Component, Input, OnChanges, SimpleChanges, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // Import isPlatformBrowser
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

// Required for Chart.js to work with ng2-charts
import 'chart.js/auto';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [
    CommonModule,
    BaseChartDirective
  ],
  templateUrl: './charts.component.html',
  styleUrl: './charts.component.scss'
})
export class ChartsComponent implements OnInit, OnChanges { // Implement OnInit
  @Input() chartType: ChartType = 'bar';
  @Input() chartData: { [key: string]: number } = {};
  @Input() title: string = 'Chart';

  public chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y + ' min';
            } else if (context.parsed !== null) {
              label += context.raw + ' min';
            }
            return label;
          }
        }
      }
    }
  };

  public chartActualData: ChartData<'bar' | 'doughnut' | 'line'> = {
    labels: [],
    datasets: []
  };

  public isBrowser: boolean; // Property to hold the platform check result

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId); // Perform check in constructor
  }

  ngOnInit(): void {
    // If not in browser, no need to update chart initially as canvas won't be there
    if (this.isBrowser) {
      this.updateChart();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Only update chart if in browser
    if (this.isBrowser && (changes['chartData'] || changes['chartType'])) {
      this.updateChart();
    }
  }

  private updateChart(): void {
    const labels = Object.keys(this.chartData).sort();
    const data = labels.map(label => this.chartData[label]);

    if (this.chartType === 'doughnut') {
      this.chartActualData = {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: this.generateColors(data.length),
          hoverBackgroundColor: this.generateColors(data.length, true),
          borderWidth: 1,
        }]
      };
      if (this.chartOptions?.plugins?.legend) {
        this.chartOptions.plugins.legend.position = 'right';
      }
    } else {
      this.chartActualData = {
        labels: labels,
        datasets: [{
          data: data,
          label: 'Duration (Minutes)',
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
          hoverBackgroundColor: 'rgba(75, 192, 192, 0.8)',
          hoverBorderColor: 'rgba(75, 192, 192, 1)',
        }]
      };
      if (this.chartOptions?.plugins?.legend) {
        this.chartOptions.plugins.legend.position = 'top';
      }
    }
  }

  private generateColors(numColors: number, hover: boolean = false): string[] {
    const colors: string[] = [];
    for (let i = 0; i < numColors; i++) {
      const hue = (i * 137 + 51) % 360;
      const saturation = 70;
      const lightness = hover ? 60 : 50;
      colors.push(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
    }
    return colors;
  }
}