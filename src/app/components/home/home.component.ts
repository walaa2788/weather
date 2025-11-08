import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { WeatherResponse } from 'src/app/shared/models/weather.model';
import { SearchService } from 'src/app/shared/search.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  constructor(private _FormBuilder: FormBuilder, private _SearchService: SearchService) { }

  search: FormGroup = this._FormBuilder.group({
    search: ['']
  })



  weatherDate!: WeatherResponse;



  getapi(city: string): void {
    this._SearchService.getWeatherForecast(city).subscribe({

      next: (respons) => {
        this.weatherDate = respons;

        console.log('weatherDate', this.weatherDate);
      }
    })
  }

  ngOnInit(): void {
    this.getapi('cairo')
  }

  getWeatherIcon(code: number): string {
  /*
    كود الطقس حسب API ممكن يمثل:
    - 1000: Sunny / Clear
    - 1003: Partly Cloudy
    - 1006: Cloudy
    - 1009: Overcast
    - 1030, 1135, 1147: Mist / Fog
    - 1063, 1180, 1183: Light Rain
    - 1150, 1153: Drizzle
    - 1066, 1114, 1210: Snow
    - 1273, 1276: Thunderstorm
  */

  if (code === 1000) return 'fa-sun'; // Clear / Sunny
  if (code === 1003) return 'fa-cloud-sun'; // Partly Cloudy
  if (code === 1006) return 'fa-cloud'; // Cloudy
  if (code === 1009) return 'fa-cloud-meatball'; // Overcast
  if ([1030, 1135, 1147].includes(code)) return 'fa-smog'; // Fog / Mist
  if ([1063, 1180, 1183, 1186, 1189].includes(code)) return 'fa-cloud-rain'; // Rain
  if ([1150, 1153, 1156, 1159].includes(code)) return 'fa-cloud-showers-heavy'; // Drizzle
  if ([1066, 1114, 1210, 1213, 1216].includes(code)) return 'fa-snowflake'; // Snow
  if ([1273, 1276, 1279, 1282].includes(code)) return 'fa-bolt'; // Thunderstorm

  return 'fa-question'; // Unknown
}

}
