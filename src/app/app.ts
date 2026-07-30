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
    // this.mylocalstorage = local_storage!
    this.productsService.getAll().subscribe(products => {
      this.products.update(v => products);
      const savedProducts = localStorage.getItem("products");
      if (!savedProducts) {
        localStorage.setItem("products", JSON.stringify(this.products()));
      } else {
        this.products.update(v => JSON.parse(localStorage.getItem("products") + ''))
      }
    })
    
  }


  handleClick(data: Data[]): Data[] {
    console.log('-------', this.products);
    return this.products();
  }

  public newProductData = {
    title: '',
    description: '',
    price: 0
  };

  addProduct() {
    

    if (!this.newProductData.title || !this.newProductData.description) return

    const newProduct: Data = {
      id: Date.now(),
      title: this.newProductData.title,
      description: this.newProductData.description,
      price: this.newProductData.price,
      image: "https://th.bing.com/th/id/OIP.WdUjooYsGw5I04qYSIKkswHaHa?w=179&h=180&c=7&r=0&o=7&pid=1.7&rm=3"

    }

    this.productsService.save(newProduct).subscribe({
      next: (response) => {
        console.log(response)

        this.products.update(v => [...v, response]);
        localStorage.setItem('products', JSON.stringify(this.products()));
        
        this.newProductData.description = ''
        this.newProductData.title = '',
        this.newProductData.price = 0
         
      },
      error: (error) => {
        throw error;
      }
    })
    console.log("ssddssddssd", localStorage.getItem('products'))

  }

}