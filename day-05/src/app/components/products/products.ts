
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: Product[] = [];

  private productService = inject(ProductService);
  private router = inject(Router);

 ngOnInit(): void {
  this.productService.getProductsObservable().subscribe(data => {
    this.products = data;
  });
}
  getFinalPrice(product: Product): number {
    return product.price -
      (product.price * product.discount / 100);
  }

  goToProductDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }

  deleteProduct(id: number): void {
  this.productService.deleteProduct(id);

  this.productService.getProductsObservable().subscribe(data => {
    this.products = data;
  });
}

}
