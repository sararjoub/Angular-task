
import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  private productService = inject(ProductService);

  featuredProducts: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;

  ngOnInit(): void {

    this.featuredProducts =
      this.productService.getProducts().slice(0, 3);

    this.totalProducts =
      this.productService.getProductCount();

    this.availableProducts =
      this.productService.getProducts()
        .filter(product => product.isAvailable).length;
  }
}
