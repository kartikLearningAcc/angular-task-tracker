import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { routes } from '../../app.routes';
import { OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  name=signal('')
  id=signal(0)
  age=signal(0)
  constructor(public router:ActivatedRoute){}
    ngOnInit(){
      this.router.queryParams.subscribe((params)=>{
        console.log(params);
        this.name.set(params['name'])
        
      }) 
    }
  }

