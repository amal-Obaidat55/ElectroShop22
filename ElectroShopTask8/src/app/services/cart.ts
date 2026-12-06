import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart: CartItem[] = [];

  order: any;

  constructor(private http: HttpClient) {}

  addToCart(product: Product) {

    let item = this.cart.find(
      x => x.product.id === product.id
    );

    if (item) {
      if (item.quantity < product.stock) {
        item.quantity++;
      }
    } else if (product.stock > 0) {
      this.cart.push({
        product: product,
        quantity: 1
      });
    }
  }

  removeProduct(id: number) {
    this.cart = this.cart.filter(
      x => x.product.id !== id
    );
  }

  getPrice(product: Product) {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }

  getSubtotal(item: CartItem) {
    return this.getPrice(item.product) * item.quantity;
  }

  getTotal() {
    let total = 0;

    for (let item of this.cart) {
      total += this.getSubtotal(item);
    }

    return total;
  }

  placeOrder(data: any) {
    return this.http.post<any>(
      'https://dummyjson.com/carts/add',
      data
    );
  }
}