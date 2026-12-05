import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductDetails } from './product-details/product-details';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { SpecialOffer } from './special-offer/special-offer';

const routes: Routes = [
  {path:'' , component:Home},
  {path:'details/:id',component:ProductDetails},
  {path:'products',component:Products},
  {path:'categories',component:Categories},
  {path:'special',component:SpecialOffer}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
