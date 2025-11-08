import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  constructor(private _HttpClient:HttpClient) { }
  urlapi(namecity:string):Observable<any>{
    return this._HttpClient.get(`http://api.weatherapi.com/v1/forecast.json?key=3677bed892474b30b7a122242220806&q=${namecity}&days=7`)
  }
}
