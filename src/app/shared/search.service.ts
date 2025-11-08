import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  private readonly API_KEY = '3677bed892474b30b7a122242220806';
  private readonly BASE_URL = 'http://api.weatherapi.com/v1/forecast.json';


  constructor(private http: HttpClient) { }


  getWeatherForecast(city: string, days: number = 7): Observable<any> {
    return this.http.get(`${this.BASE_URL}`, {
      params: {
        key: this.API_KEY,
        q: city,
        days: days.toString()
      }

    });
  }


}
