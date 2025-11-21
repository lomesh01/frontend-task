import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductWithSideDetai } from './product-with-side-detai';

describe('ProductWithSideDetai', () => {
  let component: ProductWithSideDetai;
  let fixture: ComponentFixture<ProductWithSideDetai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductWithSideDetai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductWithSideDetai);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
