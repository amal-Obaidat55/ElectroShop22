import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  constructor(private route : Router){}
  
  productService = inject(ProductService);
  products = this.productService.getProducts();

  goToDetails(id : number){
    this.route.navigate(['details',id]);
  }
}
