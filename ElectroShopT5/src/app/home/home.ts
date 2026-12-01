import { Component, inject } from '@angular/core';
import { Product2 } from '../services/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  constructor(private route : Router){}
  products2 = inject(Product2);
  offers = this.products2.getProducts();

  totalProducts: number = 0;
  availableProducts: number = 0;

  ngOnInit(){
    this.offers = this.offers.filter(p=>p.discount >= 10)

    this.products2.getProductCount()
        .subscribe(data => {
            this.totalProducts = data;
        });

    this.products2.getAvailableProductCount()
        .subscribe(data => {
            this.availableProducts = data;
        });
  }

  goToDetails(id : number){
    this.route.navigate(['/products',id])
  }


}
