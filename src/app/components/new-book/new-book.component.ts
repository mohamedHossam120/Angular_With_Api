import { Component, OnInit } from '@angular/core';
import { BooksService } from '../../features/auth/services/books.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-new-book',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './new-book.component.html',
  styleUrls: ['./new-book.component.scss'] 
})
export class NewBookComponent implements OnInit {
  data: any[] = [];

  constructor(private _booksService: BooksService) {}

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
}
