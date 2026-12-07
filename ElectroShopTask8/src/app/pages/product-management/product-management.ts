import { Component, signal } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement {

  products = signal<Product[]>([]);
  selectedProduct = signal<Product | undefined>(undefined);

  constructor(public service: ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products.set(data.products);
    });
  }

  edit(id: number) {
    this.service.getProductById(id).subscribe(data => {
      this.selectedProduct.set(data);
    });
  }

  update(product: Product) {
    this.service.updateProduct(product.id, product)
      .subscribe(data => {

        this.products.set(
          this.products().map(p =>
            p.id === data.id ? data : p
          )
        );

        this.selectedProduct.set(undefined);

        alert('Product updated successfully');
      });
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {

      this.service.deleteProduct(id).subscribe(() => {

        this.products.set(
          this.products().filter(p => p.id !== id)
        );

        this.selectedProduct.set(undefined);

        alert('Product deleted successfully');
      });
    }
  }
}