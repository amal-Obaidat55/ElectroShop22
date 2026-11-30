import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  constructor(private router : ActivatedRoute){}

  products =
    [
      {id: 1, name: "Laptop", category: "Electronics", price: 850, isAvailable: true,imgUrl: "images/laptop.jpeg", discount: 15},
      {id: 2, name: "Smartphone", category: "Electronics", price: 450,isAvailable: true, imgUrl: "images/smartphone.jpeg", discount: 0},
      {id: 3, name: "Headphones", category: "Accessories", price: 120,isAvailable: false, imgUrl: "images/headphone.jpeg", discount: 10},
      {
        id: 4,
        name: "Smart Watch",
        category: "Accessories",
        price: 180,
        isAvailable: true,
        imgUrl: "images/headphone.jpeg",
        discount: 20
      },
      {
        id: 5,
        name: "Tablet",
        category: "Electronics",
        price: 300,
        isAvailable: false,
        imgUrl: "images/headphone.jpeg",
        discount: 5
      },
      {
        id: 6,
        name: "Keyboard",
        category: "Accessories",
        price: 65,
        isAvailable: true,
        imgUrl: "images/headphone.jpeg",
        discount: 0
      },
      {
        id: 7,
        name: "Gaming Mouse",
        category: "Accessories",
        price: 45,
        isAvailable: true,
        imgUrl: "images/headphone.jpeg",
        discount: 10
      },
      {
        id: 8,
        name: "Monitor",
        category: "Electronics",
        price: 220,
        isAvailable: false,
        imgUrl: "images/headphone.jpeg",
        discount: 0
      },
    ]

  id : number =0 ;
  selectedProduct :(typeof this.products)[number] | undefined
  ngOnInit(){
  this.id = Number(this.router.snapshot.paramMap.get('id'));
  for(let product of this.products)
  {
    if(product.id == this.id)
    {
      this.selectedProduct= product;
    }
  }
  console.log(this.selectedProduct)
}

}
