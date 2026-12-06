import { Component, signal } from '@angular/core';import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {

  products = signal<Product[]>([]);

  constructor(public productService: ProductService) {}

  showCategory(category: string) {

    this.productService.getProductsByCategory(category)
      .subscribe(data => {

        this.products.set(data.products);

      });
  }
}