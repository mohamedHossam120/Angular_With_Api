import { Component, OnInit } from '@angular/core';
import { FooterComponent } from "../../components/footer/footer.component";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BooksService } from '../../features/auth/services/books.service';
import { CartService } from '../../features/auth/services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FooterComponent, RouterModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  data: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 6;

  constructor(private _booksService: BooksService, private _cartService: CartService) { }

  ngOnInit(): void {
    this._booksService.getAllBooks().subscribe({
      next: (res) => {
        this.data = res.data;
        console.log(this.data);
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }


  get paginatedBooks(): any[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.data.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number[] {
    return Array(Math.ceil(this.data.length / this.itemsPerPage)).fill(0).map((_, i) => i + 1);
  }

  changePage(page: number) {
    this.currentPage = page;
  }
 addTothisCart(id: string, quantity: number) {
  this._cartService.addToCart({ book: id, quantity }).subscribe({
    next: (res) => {
      console.log(res);
    },
    error: (err) => {
      console.log(err);
    }
  });
}


}
