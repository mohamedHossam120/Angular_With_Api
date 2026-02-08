import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor(private _httpClient: HttpClient) { }
  addToCart(data: { book: string; quantity: number }): Observable<any> {
    return this._httpClient.post('basket/item', data);
  }
  getMyCart(): Observable<any> {
    return this._httpClient.get('basket');
  }
  deleteItem(data: { book: string }): Observable<any> {
  return this._httpClient.delete('basket/item',{
    body: data
  });
}
}
