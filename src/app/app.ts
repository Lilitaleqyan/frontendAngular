import { Component, inject, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { ProductComponent } from './components/product/product.component';
import { Data } from './data/product';
import { CommonModule } from '@angular/common';
import { ProductsService } from './services/products.services';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from './footer/app.footer';
import { HeaderComponent } from './header/app.header';



@Component({
  selector: 'app-root',
  imports: [ProductComponent, CommonModule, FormsModule, FooterComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App implements OnInit {
  protected readonly title = signal('project_1');
  private productsService = inject(ProductsService);

  products = signal<Data[]>([]);
  ngOnInit(): void {
    this.productsService.getAll().subscribe((products) => {
      this.products.update((v) => products);
    });
  }

  handleClick(data: Data[]): Data[] {
    console.log('-------', this.products);

     return this.products();
  }
}
