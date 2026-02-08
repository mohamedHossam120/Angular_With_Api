import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private _httpClient: HttpClient) { }
  login(data: any): Observable<any> {
    return this._httpClient.post('auth/login', data);
  }
  resetPassword(data: any): Observable<any> {
    return this._httpClient.post('auth/reset-password', data);
  }
  forgetPassword(data: any): Observable<any> {
    return this._httpClient.post('auth/forgot-password', data);
  }
  changePassword(data: any): Observable<any> {
    return this._httpClient.post('auth/change-password', data);
  }
  registerUser(data:any):Observable<any>{
    return this._httpClient.post('auth/register',data);
  }


}
