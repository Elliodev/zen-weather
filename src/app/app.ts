import { Component, inject, signal } from '@angular/core';
import { Weather } from './services/weather';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('zen-weather');

  private weatherService = inject(Weather);

  searchCity = signal('');
  weatherData = signal<any>(null);
  loadingStatus = signal(false);

  fetchWeather() {
    this.loadingStatus.set(true);
    this.weatherService.getWeather(this.searchCity()).subscribe({
      next: (data) => {
        this.weatherData.set(data);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('complete');
        this.loadingStatus.set(false);
      },
    });
  }
}
