import { Component, effect, signal,computed, WritableSignal, Signal } from '@angular/core';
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
color="black"
constructor(){
  //Creates a reactive side-effect that re-runs when signals change
  //Why only in constructor?Because it needs an Angular injection context, and the constructor provides one
  effect(()=>{
    console.log("this is count",this.count());
    if(this.count()>3)
    {this.color="green"
    if(this.count()==10){
      this.count.set(0)
    } 
  }
  })

}

data=0;
updateData(){
  this.data++
}
count= signal(1)
updateCount(){

  this.count.set(this.count()+1)
}

//computed signals
  height=signal(100);
  width=signal(20);
  area=computed(()=>this.height()*this.width())
speed=signal(0)
// // datatypes in signals
// In Angular Signals:
// TypeDescriptionCan you change the value?Created byWritableSignal<T>Mutable signalYes (.set() / .update())signal()Signal<T>Read-only signalNocomputed(), asReadonly(), etc.

dataSigsignal:WritableSignal<string|number|boolean>= signal <string|number|boolean>("anil")
users:WritableSignal<string[]>=signal(['anil','abhi'])
speeds:Signal<number>=computed<number>(()=>90)
//datatypes ofr computed signals
//setting data for signals by set()

stuName:WritableSignal<string>=signal('')
resetvalue(){
  this.stuName.set("give a name ex john")
}
setValue(val:string){
  this.stuName.set(val)
}
// directives, control flow statements BlockPurposeRelated Sub-blocks@ifConditional rendering@else if, @else@forLooping / repeating content@empty@switchMulti-way conditional selection@case, @default@deferLazy loading of template parts@placeholder, @loading, @error

ifprsent=signal(false)
//@for directive
usersArray=signal(["sanjana","sam","deepti"])
userDetail=signal([
  {id:1,name:"ani"},
  {id:2,name:"bharath"}
])
}
