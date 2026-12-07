import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Products } from '../../spiservice/products';
import { Product } from '../../spiservice/productDatatype';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  constructor(private productService:Products){}
  private readonly http = inject(HttpClient);
  private readonly apiURL = 'https://dummyjson.com/products';

 ngOnInit() {
    this.productService.getProducts().subscribe((data)=>{
console.log(data);
this.productdatas.set(data.Products)

    })
  }
  productdatas=signal<Product[]|undefined>(undefined)
}
