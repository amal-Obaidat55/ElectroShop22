import { Component } from '@angular/core';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css'
})
export class OrderConfirmation {

  constructor(public cartService: CartService) {}

}