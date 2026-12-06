import { Component } from '@angular/core';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCart {

  constructor(public cartService: CartService) {}

}