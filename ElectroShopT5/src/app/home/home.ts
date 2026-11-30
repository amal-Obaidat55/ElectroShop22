import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  offers = [
    {id : 1 , name : "Laptop" , price : 250 , img : '/images/laptop.jpeg', discount : 50},
    {id : 2 , name : "iPad" , price : 350 , img : '/images/laptop.jpeg' , discount : 25},
    {id : 3 , name : "Headphones" , price : 25, img : '/images/laptop.jpeg' , discount : 30}
  ]
}
