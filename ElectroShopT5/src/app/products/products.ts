import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product2 } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  products2 = inject(Product2);

  products: Product[] = [];

  constructor(private router: Router) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.products2.getProductObservable()
      .subscribe(data => {
        this.products = data;
      });
  }

  goToDetails(id: number) {
    this.router.navigate(['products', id]);
  }

  updateProduct(product: Product) {

    let updatedProduct = {...product, price: 1000};

    this.products2.updateProduct(product.id, updatedProduct);

    this.loadProducts();
  }

  delete(id: number) {
    this.products2.deleteProduct(id);

    this.loadProducts();
  }

  addProduct(product: Product) {
    this.products2.addProduct(product);

    this.loadProducts();
  }
}