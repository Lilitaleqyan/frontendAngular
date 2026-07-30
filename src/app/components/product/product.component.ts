import {Component, Input} from '@angular/core';
import {CommonModule} from '@angular/common';
import { Data } from '../../data/product';
@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    imports: [CommonModule],
    standalone: true
})
export class ProductComponent   { 
  
    @Input() public item: Data;
    details:boolean = false;

    @Input() public response: Data[]



}