import { Component ,inject } from '@angular/core';
import { ProductService } from '../services/product-service';
import { ProductInterface } from '../models/product-interface';
@Component({
  selector: 'app-special-offer',
  standalone: false,
  styleUrl: './special-offer.css',
  templateUrl: './special-offer.html',
})
export class SpecialOffer {

    productService = inject(ProductService);

    products: ProductInterface[] = [];

    ngOnInit() {
        this.products = this.productService.getSpecialOffers();
    }

    getFinalPrice(product: ProductInterface): number {
        return product.price - (product.price * product.discount);
    }
}