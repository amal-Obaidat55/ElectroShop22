import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product-service';
import { ProductInterface } from '../models/product-interface';

@Component({
    selector: 'app-categories',
    standalone: false,
    templateUrl: './categories.html',
    styleUrl: './categories.css'
})
export class Categories {

    productService = inject(ProductService);

    categories: string[] = [];

    selectedCategory: string = '';

    selectedProducts: ProductInterface[] = [];

    ngOnInit() {
        this.categories = this.productService.getCategories();
    }

    selectCategory(category: string) {
        this.selectedCategory = category;

        this.selectedProducts =
            this.productService.getProductsByCategory(category);
    }

    getCount(category: string) {
        return this.productService.getCategoryCount(category);
    }
}