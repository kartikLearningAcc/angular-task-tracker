import { Component, signal } from '@angular/core';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(public router:Router){}
userData=signal({name:'sidhu',age:29,id:1})
  
//   goToProfile(){
//      this.route.navigate(['profile'],{
//      queryParams:{id:10,name:'peter',age:40}
  
//   })
// }
}

