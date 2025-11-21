import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotDealGrid } from './hot-deal-grid';

describe('HotDealGrid', () => {
  let component: HotDealGrid;
  let fixture: ComponentFixture<HotDealGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotDealGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HotDealGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
