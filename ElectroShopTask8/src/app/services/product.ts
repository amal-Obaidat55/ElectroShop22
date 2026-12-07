import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  url = 'https://dummyjson.com/products';

  categories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<{ products: Product[] }>(
      this.url + '?limit=0'
    );
  }

  getProductById(id: number) {
  return this.http.get<Product>(this.url + '/' + id);
}

  getProductsByCategory(category: string) {
    return this.http.get<{ products: Product[] }>(
      this.url + '/category/' + category
    );
  }

  discountedPrice(product: Product) {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }

  updateProduct(id: number, product: Product) {
  return this.http.put<Product>(
    this.url + '/' + id, product
  );
}

deleteProduct(id: number) {
  return this.http.delete(
    this.url + '/' + id
  );
}
}
