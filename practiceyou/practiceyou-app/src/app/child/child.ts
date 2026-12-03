import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.scss',
  templateUrl: './child.html',
})
export class Child {
  @Input() userNamefromparent:string=" "
  @Output() selecteduserdisplaycommingfromchild=new EventEmitter()
  whichUser(name:string|undefined){
    this.selecteduserdisplaycommingfromchild.emit(name)
    
  }
}
