import { Component, Output, EventEmitter, inject, OnChanges, SimpleChanges, OnInit} from "@angular/core";
import { Data } from "../data/product";
import { ProductsService } from "../services/products.services";
import { FormsModule } from "@angular/forms";
@Component({
  selector: 'app-footer',
  templateUrl: './app.footer.html',
  imports: [FormsModule],
})
export class FooterComponent implements OnChanges {
  products: Data[] = [];

  private readonly productService = inject(ProductsService);

  data: Data[] = [];
  username = '';

  isClicked: boolean = false;
  @Output() clicked = new EventEmitter<Data[]>();

  clickMe() {
    this.isClicked = !this.isClicked;
    this.productService.getAll().subscribe((products) => {
      this.data = products;
      this.clicked.emit(this.data);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isClicked'] && this.isClicked) {
      this.productService.getAll().subscribe((products) => {
        this.data = products;
        this.clicked.emit(this.data);
      });
    }
  }
  handleClick(data: Data[]): Data[] {
    console.log('-------', this.products);
    return this.products;
  }
}
