import { Service } from '@angular/core';

@Service()
export class ProductService {
    constructor(){
        console.log("service called");
        
    }
    getProducts(){
        return [{id:1, name:'mobile',price:1000},
            {id:2, name:'car',price:2000},
            {id:3, name:'bus',price:5000}
            
        ]
    }
}
