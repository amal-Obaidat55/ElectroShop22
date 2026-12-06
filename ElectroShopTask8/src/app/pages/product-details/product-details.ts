import { Component, signal } from '@angular/core';import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

product = signal<Product | undefined>(undefined);
  constructor(
    private route: ActivatedRoute,
    public productService: ProductService,
    public cartService: CartService
  ) {}

  ngOnInit() {

  let id = Number(this.route.snapshot.paramMap.get('id'));

  this.productService.getProductById(id).subscribe(data => {

    this.product.set(data);

  });
}
}