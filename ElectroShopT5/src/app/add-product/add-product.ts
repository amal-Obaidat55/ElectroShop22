import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product2 } from '../services/product';
import { Product } from '../models/product';
@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  productService = inject(Product2);
  router = inject(Router);

  product: Product = {
    id: 0,
    name: '',
    descpirtion: '',
    price: 0,
    discount: 0,
    category: '',
    imgUrl: '',
    isAvailable: true
  };

  add() {
    this.product.id = Date.now();

    this.productService.addProduct(this.product);

    this.router.navigate(['/products']);
  }
}