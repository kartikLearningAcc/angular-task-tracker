import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-box',
  styles: `.search-box{color: goldenrod;}`,
  template: ` <p>search-box works!
    <input class="search-box" type="text" placeholder="search here">
  </p> `,
})
export class SearchBox {}
