import { Component } from '@angular/core';
import { SearchBar } from "../../components/search-bar/search-bar";
import { Banner } from "../../components/banner/banner";
import { ShopByGrid } from "../../shared/shop-by-grid/shop-by-grid";
import { HotDealGrid } from "../../shared/hot-deal-grid/hot-deal-grid";
import { ProductOfferCard } from "../../shared/product-offer-card/product-offer-card";
import { ProductWithSideDetai } from "../../shared/product-with-side-detai/product-with-side-detai";
import { ProductGrid } from "../../shared/product-grid/product-grid";

@Component({
  selector: 'app-header',
  imports: [SearchBar, Banner, ShopByGrid, HotDealGrid, ProductOfferCard, ProductWithSideDetai, ProductGrid],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

}
