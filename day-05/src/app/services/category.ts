import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ProductService } from './product';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private productService: ProductService) {}

  getCategories(): Observable<string[]> {

    const categories = [
      ...new Set(
        this.productService.getProducts()
          .map(product => product.category)
      )
    ];

    return of(categories).pipe(delay(1500));
  }
}