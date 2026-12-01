import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product';
import { Product2 } from '../services/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  constructor(private router: ActivatedRoute) { }

  products2 = inject(Product2)
  products = this.products2.getProducts();

  id: number = 0;
  selectedProduct: (typeof this.products)[number] | undefined
  ngOnInit() {
    this.id = Number(this.router.snapshot.paramMap.get('id'));

    for (let product of this.products) {
      if (product.id == this.id) {
        this.selectedProduct = product;
      }
    }
  }


}
