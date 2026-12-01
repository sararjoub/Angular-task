import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { Categories } from './components/categories/categories';
import { ProductDetails } from './components/product-details/product-details';
import { NotFound } from './components/not-found/not-found';
import { AddProduct } from './components/add-product/add-product';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Navbar, Home, Products, Categories, ProductDetails, NotFound, AddProduct],
 imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
