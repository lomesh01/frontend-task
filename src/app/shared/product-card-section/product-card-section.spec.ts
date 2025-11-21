import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCardSection } from './product-card-section';

describe('ProductCardSection', () => {
  let component: ProductCardSection;
  let fixture: ComponentFixture<ProductCardSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCardSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
