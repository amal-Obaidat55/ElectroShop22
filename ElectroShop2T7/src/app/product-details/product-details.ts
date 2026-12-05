import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product-service';
import { ProductInterface } from '../models/product-interface';

@Component({
    selector: 'app-product-details',
    standalone: false,
    templateUrl: './product-details.html',
    styleUrl: './product-details.css'
})
export class ProductDetails {

    productService = inject(ProductService);
    route = inject(ActivatedRoute);
    router = inject(Router);

    product: ProductInterface | undefined;

    finalPrice: number = 0;
    discountAmount: number = 0;

    ngOnInit() {

        let id = Number(this.route.snapshot.paramMap.get('id'));

        this.product = this.productService.getProductById(id);

        if (this.product) {

            this.discountAmount =
                this.product.price * this.product.discount;

            this.finalPrice =
                this.product.price - this.discountAmount;
        }
    }

    backToProducts() {
        this.router.navigate(['products']);
    }
}