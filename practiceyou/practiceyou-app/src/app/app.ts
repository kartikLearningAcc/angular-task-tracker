import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signup } from './signup/signup';

@Component({
  imports: [RouterOutlet, Signup],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
 
})
export class App {
  protected readonly title = signal('practiceyou-app');
name="sampada" 
// 1
eventfunctionname(){
  alert("hello sampada")
}


inputEventexample(evename:string){
  console.log(evename)
}
handleEvent (eventName: string) {
console. log(eventName);
}
// 1 end 1:55:20 https://www.youtube.com/watch?v=t7oFCUmBJO0

//2 property binding 
//
btnDisable=false
toggle(){
  this.btnDisable=!this.btnDisable;
}
}
