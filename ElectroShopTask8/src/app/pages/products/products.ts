import { Component, signal } from '@angular/core';import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {



products = signal<Product[]>([]);
  constructor(
    public productService: ProductService,
    public cartService: CartService
  ) {}

  ngOnInit() {
  this.productService.getProducts().subscribe(data => {

    this.products.set(
      data.products.filter(product =>
        this.productService.categories.includes(product.category)
      )
    );

    console.log(this.products());
  });
}
}
