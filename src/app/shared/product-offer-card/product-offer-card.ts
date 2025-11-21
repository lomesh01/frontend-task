import { Component, Input } from '@angular/core';
export interface Product {
  id: string
  name: string
  currentPrice: number
  originalPrice: number
  discount: number
  image?: string
  sold: number
  inStock: number
}

@Component({
  selector: 'app-product-offer-card',
  imports: [],
  templateUrl: './product-offer-card.html',
  styleUrl: './product-offer-card.css',
})
export class ProductOfferCard {
 @Input() discount: string = '';
  @Input() oldPrice: string = '';
  @Input() sold: number = 0;
  @Input() stock: number = 0;
  @Input() title: string = 'Title';

  @Input() day = 0;
  @Input() hour = 0;
  @Input() min = 0;
  @Input() sec = 0;
}
