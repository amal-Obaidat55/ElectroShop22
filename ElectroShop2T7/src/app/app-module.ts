import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { SpecialOffer } from './special-offer/special-offer';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Home, Products, Categories, ProductDetails, NotFound, SpecialOffer],
  imports: [BrowserModule, AppRoutingModule ,FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
