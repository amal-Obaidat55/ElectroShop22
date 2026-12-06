import { Component } from '@angular/core';
import { CartService } from '../../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  name = '';
  email = '';
  phone = '';
  address = '';

  errorMessage = '';
  submitting = false;

  constructor(
    public cartService: CartService,
    private router: Router
  ) {}

  submitOrder() {

    if (this.cartService.cart.length === 0) {
      return;
    }

    let order = {

      userId: 1,

      customerName: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,

      products: this.cartService.cart.map(item => ({
        id: item.product.id,
        quantity: item.quantity
      })),

      total: this.cartService.getTotal()
    };

    this.submitting = true;
    this.errorMessage = '';

    this.cartService.placeOrder(order).subscribe({

      next: data => {

        this.cartService.order = {

          ...order,

          id: data.id,

          items: [...this.cartService.cart]

        };

        this.cartService.cart = [];

        this.router.navigate(['/order-confirmation']);
      },

      error: () => {

        this.errorMessage = 'Failed to submit order';
        this.submitting = false;

      }

    });
  }
}