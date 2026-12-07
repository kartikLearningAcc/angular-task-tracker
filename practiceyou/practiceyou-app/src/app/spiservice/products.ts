import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { ProductsResponse } from './productDatatype';

@Service()
export class Products {
  private readonly http = inject(HttpClient);
  private readonly apiURL = 'https://dummyjson.com/products';

  getProducts() {
    return this.http.get<ProductsResponse>(this.apiURL);
  }
  productdatas=signal('')
}// dependency injection with the help of inject()