import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductOfferCard } from './product-offer-card';

describe('ProductOfferCard', () => {
  let component: ProductOfferCard;
  let fixture: ComponentFixture<ProductOfferCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductOfferCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductOfferCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
