import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Data } from '../../data/product';



@Component({
  selector: 'item-product',
  templateUrl: './item-product.component.html',
  imports: [CommonModule, FormsModule],
  standalone: true,
})
export class ItemComponent {
  @Input() public item: Data;
  details: boolean = false;
}
