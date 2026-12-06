import { Component, signal } from '@angular/core';import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.html',
  styleUrl: './offers.css'
})
export class Offers {

products = signal<Product[]>([]);
  constructor(public productService: ProductService) {}

  ngOnInit() {

  this.productService.getProducts().subscribe(data => {

    this.products.set(
      data.products.filter(product =>
        product.discountPercentage > 0 &&
        this.productService.categories.includes(product.category)
      )
    );

  });

  }
}