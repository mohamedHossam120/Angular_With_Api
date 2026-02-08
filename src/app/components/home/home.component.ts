import { Component } from '@angular/core';
import { AuthRoutingModule } from "../../features/auth/auth-routing.module";
import { HeaderComponent } from "../header/header.component";
import { PopularBooksComponent } from '../popular-books/popular-books.component';
import { CategoriesComponent } from "../categories/categories.component";
import { NewBookComponent } from "../new-book/new-book.component";
import{FeaturedBookComponent} from "../featured-book/featured-book.component"
import { OfferComponent } from "../offer/offer.component";
import { LastArticleComponent } from "../last-article/last-article.component";
import { FooterComponent } from "../footer/footer.component";
@Component({
  selector: 'app-home',
  imports: [AuthRoutingModule, HeaderComponent, PopularBooksComponent, CategoriesComponent, NewBookComponent, FeaturedBookComponent, OfferComponent, LastArticleComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
