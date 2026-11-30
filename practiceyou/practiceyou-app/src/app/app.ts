import { Component, effect, signal,computed } from '@angular/core';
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
name="sam" 
// 1
eventfunctionname(){
  alert("hello sam")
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
//signal
constructor(){
  effect(()=>{
    console.log("this is count",this.count());
    if(this.count()==10){
      this.count.set(0)
    }
  })
}

data=0;
updateData(){
  this.data++
}
count= signal(20)
updateCount(){

  this.count.set(this.count()+1)
}

//computed signals
  height=signal(100);
  width=signal(20);
  area=computed(()=>this.height()*this.width())
}
