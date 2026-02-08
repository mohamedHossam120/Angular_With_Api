import { Component, OnInit } from '@angular/core';
import { BooksService } from '../../features/auth/services/books.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  categories: any[] = [];
  constructor(private _bookservice: BooksService) { }
  ngOnInit(): void {
    this._bookservice.getAllCategories().subscribe({
      next: (res) => {
        console.log('Response:', res);
        this.categories = res;
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
}

