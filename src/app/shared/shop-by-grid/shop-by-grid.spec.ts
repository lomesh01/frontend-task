import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopByGrid } from './shop-by-grid';

describe('ShopByGrid', () => {
  let component: ShopByGrid;
  let fixture: ComponentFixture<ShopByGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopByGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopByGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
