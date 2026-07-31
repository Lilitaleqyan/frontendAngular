import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../../data/product';
import { ProductsService } from '../../services/products.services';
import { FormsModule } from '@angular/forms';
import {ItemComponent} from './item.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  imports: [CommonModule, FormsModule, ItemComponent],
  standalone: true,
})
export class ProductComponent implements OnInit {
  @Input() public response: Data[];

  private productsService = inject(ProductsService);
  products = signal<Data[]>([]);
  ngOnInit(): void {
    this.productsService.getAll().subscribe((products) => {
      this.products.update(v=>products);
    });
  }
  public newProductData = {
    title: '',
    description: '',
    price: 0,
  };

  addProduct() {
    if (!this.newProductData.title || !this.newProductData.description) return;

    const newProduct: Data = {
      id: Date.now(),
      title: this.newProductData.title,
      description: this.newProductData.description,
      price: this.newProductData.price,
      image:
        'https://th.bing.com/th/id/OIP.WdUjooYsGw5I04qYSIKkswHaHa?w=179&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    };

    this.productsService.save(newProduct).subscribe({
      next: (response) => {
        console.log(response);
        this.products.update(v=>[...v, response]);
        this.newProductData.description = '';
        this.newProductData.title = '';
        this.newProductData.price = 0;
      },
      error: (error) => {
        throw error;
      },
    });
  }
}
