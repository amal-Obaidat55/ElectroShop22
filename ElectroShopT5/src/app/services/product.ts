import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Observable, of } from 'rxjs';
@Injectable({
    providedIn: 'root'
})
export class Product2 {
    products: Product[] =
        [
            { id: 1, name: "Laptop", category: "Electronics", descpirtion: "###", price: 850, isAvailable: true, imgUrl: "images/laptop.jpeg", discount: 15 },
            { id: 2, name: "Smartphone", category: "Electronics", descpirtion: "###", price: 450, isAvailable: true, imgUrl: "images/smartphone.jpeg", discount: 0 },
            { id: 3, name: "Headphones", category: "Accessories", descpirtion: "###", price: 120, isAvailable: false, imgUrl: "images/headphone.jpeg", discount: 10 },
            { id: 4, name: "Smart Watch", category: "Accessories", descpirtion: "###", price: 180, isAvailable: true, imgUrl: "images/headphone.jpeg", discount: 20 },
            { id: 5, name: "Tablet", category: "Electronics", descpirtion: "###", price: 300, isAvailable: false, imgUrl: "images/headphone.jpeg", discount: 5 },
            { id: 6, name: "Keyboard", category: "Accessories", descpirtion: "###", price: 65, isAvailable: true, imgUrl: "images/headphone.jpeg", discount: 0 },
            { id: 7, name: "Gaming Mouse", category: "Accessories", descpirtion: "###", price: 45, isAvailable: true, imgUrl: "images/headphone.jpeg", discount: 10 },
            { id: 8, name: "Monitor", category: "Electronics", descpirtion: "###", price: 220, isAvailable: false, imgUrl: "images/headphone.jpeg", discount: 0 },
        ]

    getProducts() {
        return this.products;
    }
    getProductById(id: number) {
        return this.products.filter(p => p.id === id);
    }
    addProduct(product: Product) {
        this.products.push(product);
    }
    updateProduct(id: number, updatedProduct: Product) {
        let index = this.products.findIndex(p => p.id === id);

        if (index !== -1) {
            this.products[index] = updatedProduct;
        }
    }
    deleteProduct(id: number) {
        this.products = this.products.filter(
            product => product.id !== id
        );
    }
    getProductObservable(): Observable<Product[]> {
        return of(this.products)
    }
    getProductCount(): Observable<number> {
        return of(this.products.length);
    }
    getAvailableProductCount(): Observable<number> {
        return of(
            this.products.filter(p => p.isAvailable).length
        );
    }

}
