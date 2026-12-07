import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { Offers } from './pages/offers/offers';
import { ShoppingCart } from './pages/shopping-cart/shopping-cart';
import { Checkout } from './pages/checkout/checkout';
import { OrderConfirmation } from './pages/order-confirmation/order-confirmation';
import { ProductManagement } from
  './pages/product-management/product-management';
const routes: Routes = [

  { path: '', component: Products },

  { path: 'products', component: Products },

  { path: 'products/:id', component: ProductDetails },

  { path: 'categories', component: Categories },

  { path: 'offers', component: Offers },

  { path: 'cart', component: ShoppingCart },

  { path: 'checkout', component: Checkout },

  {
    path: 'order-confirmation',
    component: OrderConfirmation
  },
  { path: 'management', component: ProductManagement },

  { path: '**', redirectTo: 'products' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}