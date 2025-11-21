import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./main-navigation-pages/header/header";
import { Footer } from './main-navigation-pages/footer/footer';
import { ProductOfferCard } from "./shared/product-offer-card/product-offer-card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, ProductOfferCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-developer-task');
}
