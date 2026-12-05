import { Injectable } from '@angular/core';
import { ProductInterface } from '../models/product-interface';
import { Observable, of } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class ProductService {
    products: ProductInterface[] = [
        { id: 1, name: "Dell", description: "###", price: 560, category: "Laptops", image: "images/laptop1.jpeg", isAvailable: true, discount: 0.40 },
        { id: 2, name: "iPhone 18 pro", description: "###", price: 1070, category: "Smartphones", image: "images/iphone.jpeg", isAvailable: true, discount: 0.70 },
        { id: 3, name: "Necklace", description: "###", price: 560, category: "Accessories", image: "images/necklace.jpeg", isAvailable: false, discount: 0 },
        { id: 4, name: "Play Station 5", description: "###", price: 560, category: "Gaming", image: "images/playstation.jpeg", isAvailable: true, discount: 0.40 },
        { id: 5, name: "Heater", description: "###", price: 560, category: "Home Appliances", image: "images/heater.jpeg", isAvailable: false, discount: 0 }
    ]

    getProducts() {
        return this.products;
    }

    getProductCount(): Observable<number> {
        return of(this.products.length);
    }
    getAvailableProductCount(): Observable<number> {
        return of(
            this.products.filter(p => p.isAvailable).length
        );
    }
    getDiscountedProducts(): Observable<number> {
        return of(
            this.products.filter(p => p.discount > 0).length
        );
    }

    getCategories() {
        return [...new Set(this.products.map(p => p.category))];
    }

    getProductsByCategory(category: string) {
        return this.products.filter(p => p.category === category);
    }

    getCategoryCount(category: string) {
        return this.products.filter(p => p.category === category).length;
    }

    getProductById(id: number) {
        return this.products.find(p => p.id === id);
    }
    getSpecialOffers() {
        return this.products.filter(p => p.discount > 0);
    }
}
