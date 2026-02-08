import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { RouterModule } from '@angular/router';
import { CartService } from '../../features/auth/services/cart.service';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [ FooterComponent, RouterModule, CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  constructor(private _cartservice: CartService) { }
  ngOnInit() {
    this._cartservice.getMyCart().subscribe({
      next: (res) => {
        this.cartItems = res.items;
        console.log('new', this.cartItems);
      },
      error: (err) => {
        console.error('Error fetching cart:', err);
      }
    });
  }
  deleteItem(id: string) {
    this._cartservice.deleteItem({ book: id }).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
