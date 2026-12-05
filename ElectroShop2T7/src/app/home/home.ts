import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  description : string = "An online store for easy and convenient shopping."

  constructor(private route : Router){}

  productService = inject(ProductService);
  products = this.productService.getProducts();

  total :number= 0;
  available = 0;
  discount = 0;

  ngOnInit(){
    this.totalProducts();
    this.totalAvailable();
    this.totalDiscounted();
  }
  goToDetails(id : number){
    this.route.navigate(['details',id]);
  }
  totalProducts(){
    this.productService.getProductCount().subscribe(data => {this.total = data;});
  }
  totalAvailable(){
    this.productService.getAvailableProductCount().subscribe(data => {this.available = data});
  }
  totalDiscounted(){
    this.productService.getDiscountedProducts().subscribe(data => {this.discount = data})
  }
}
