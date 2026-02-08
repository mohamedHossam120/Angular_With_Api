import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss'
})
export class ChangePasswordComponent {
changeForm = new FormGroup({
     password: new FormControl(null, [Validators.required]),
     password_new: new FormControl(null, [Validators.required])
   });

   errMessage: string = '';

 constructor(private _authService: AuthService) { }

  changePassword(data: FormGroup) {
    this._authService.changePassword(data.value).subscribe({
      next: (res) =>{
        localStorage.setItem('userToken', res.accessToken);
        localStorage.setItem('userImage', res.image);
      },
      error: (err) =>{
        this.errMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
