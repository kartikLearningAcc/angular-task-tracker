import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(public router:Router){

  }
  gotoprofile(){
     this.router.navigate(['profile'])
  }
}
