import { Component } from '@angular/core';
import { Counter } from '../counterService/counter';

@Component({
  imports: [],
  selector: 'app-display-count',
  styleUrl: './display-count.scss',
  templateUrl: './display-count.html',
})
export class DisplayCount {
  constructor(public dependencyVarnme:Counter)
{

}}
