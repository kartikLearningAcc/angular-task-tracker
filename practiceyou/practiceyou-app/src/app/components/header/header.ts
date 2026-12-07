import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../service/product-service';
import { Signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterLink, CommonModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  productdata:any=signal("")
  constructor(private productService:ProductService){}
  
loaddata(){
console.log();
let data=this.productService.getProducts()
console.log(data);
this.productdata.set(data)

}
  
  
}
