import { Component, effect, signal,computed, WritableSignal, Signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Signup } from './signup/signup';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { SearchBox } from './search-box/search-box';
import { Child } from './child/child';
import { DisplayCount } from './dependencyinjection/display-count/display-count';
import { ControlCount } from './dependencyinjection/control-count/control-count';
import { CommonModule } from '@angular/common';
import { TrimtextPipe } from './csutompipe/trimtext-pipe';
import { Header } from './components/header/header';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';
import { from } from 'rxjs';
import { Products } from './spiservice/products';
@Component({
  imports: [RouterOutlet, Signup, FormsModule, SearchBox, Child, DisplayCount, ControlCount, CommonModule,
    TrimtextPipe,RouterOutlet, RouterLink, Header, ReactiveFormsModule,
    FormField,
   ],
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

//switch statements
switcSigVari=signal<string>("not started")

//two way data binding
//with signal
toWyDtaBind=signal(' ')
//with property
age=20
//object with signal
toWyDtaObj=signal({
  name:"sam",
  age:24

})
handleupdate(namel:string,tarval:string){
this.toWyDtaObj.update((item)=>({...item,namel:tarval}))
}
//getter and setter for signals
//for propeties
userName=signal("sam")
get usrName(){
  return this.userName();
}
set usrname(valuevar:string){
  this.userName.set(valuevar)
}
userdataobj=signal({
  college:'akash pu college',
  email:'akash@gmail.com'
})
get usrCollege(){
  return this.userdataobj().college
}
set usrCollege(objsetingvaluevar){
   this.userdataobj.update((item)=>({...item,college:objsetingvaluevar}))
}
// to do list with example
tasks=signal([
  {id:0,title:"team lunch",completed:false}
])
deleteRecord(){
  
}
addTask(){
  if(this.title()){ 
  this.tasks.update((item)=>([...item,{id:this.tasks().length,title:this.title(),completed:false}]
  ))
this.title.set('')
}
}
deleteTask(id:number){
  return this.tasks.update((tasks)=>tasks.filter((tasks)=>tasks.id!=id))
}

//directives 
// userarraydir=signal(["abhi","sam","nav"])
  userNamefromparent=signal("this is signal from parent component wich isgoing to child")
// addNewUser(){
//   this.users.update((data)=>([...data,this.newUser()]))
// }
//   datacommimgfromchild=signal('')
// selecteduserdisplaycommingfromchild(name:string){
//   this.selecteduserdisplaycommingfromchild.set(name)
// }

///pipelines
pipelinex=signal('who is abhi')
exinputname=signal('')
amt=100
date="24-4-2026"
mobile='samsung'
todya=new Date
studetaqils=signal({name:'abhi',age:21})
trimtextvar="code step by step"
//reactiveforms
emailivariforms=new FormControl('asdf')
loggingin(){
  console.log(this.emailivariforms.value);
  
}
///formgroupping and reactive forms validation
loginform=new FormGroup({
  namesvar:new FormControl('',[Validators.required]),
  email:new FormControl(''),
  password:new FormControl('')

})
get namesvar(){
  return this.loginform.get("namesvar")
}
handleprofile(){
  console.log(this.loginform.value);
  
}

///signal forms with validation
loginmodel=signal({email:'',password:''})
loginForm=form(this.loginmodel,(field)=>{
  required(field.email,{message:"the email"})
  minLength(field.email,5,{message:"enter valid email"})
})
submitForm(){
  console.log(this.loginForm().value());
  
}
userdetails:any=undefined
addUser(data:NgForm){
  console.log(data);
  this.userdetails=data
  
}
}
