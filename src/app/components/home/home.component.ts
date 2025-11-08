import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SearchService } from 'src/app/shared/search.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  constructor(private _FormBuilder:FormBuilder ,private _SearchService:SearchService){}
  search:FormGroup=this._FormBuilder.group({
    search:['']
  })
  getapi(city:string):void{
  this._SearchService.urlapi(city).subscribe({
    next:(respons)=>{
      console.log(respons);
    }
  })
  }
  ngOnInit(): void {
    this.getapi('cairo')
  }
}
