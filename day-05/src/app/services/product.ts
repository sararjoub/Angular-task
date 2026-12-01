
import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High-performance laptop for work and study.',
      price: 850,
      image: 'images/laptop.jpg',
      category: 'Electronics',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Modern smartphone with a high-quality camera.',
      price: 450,
      image: 'images/smartphone.jpg',
      category: 'Electronics',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Comfortable headphones with clear sound.',
      price: 120,
      image: 'images/headphones.jpg',
      category: 'Accessories',
      isAvailable: false,
      discount: 10
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Smart watch for daily activity tracking.',
      price: 180,
      image: 'images/smartwatch.jpg',
      category: 'Accessories',
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Tablet',
      description: 'Portable tablet for browsing and entertainment.',
      price: 300,
      image: 'images/tablet.jpg',
      category: 'Electronics',
      isAvailable: false,
      discount: 5
    },
    {
      id: 6,
      name: 'Keyboard',
      description: 'Comfortable keyboard for everyday typing.',
      price: 65,
      image: 'images/keyboard.jpg',
      category: 'Accessories',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      description: 'Precision mouse designed for gaming.',
      price: 45,
      image: 'images/mouse.jpg',
      category: 'Accessories',
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Monitor',
      description: 'High-resolution monitor for work and entertainment.',
      price: 220,
      image: 'images/monitor.jpg',
      category: 'Electronics',
      isAvailable: false,
      discount: 0
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(product => product.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): number {
    return this.products.length;
  }

}
