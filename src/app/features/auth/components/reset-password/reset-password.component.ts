import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
  resetForm = new FormGroup({
    otp: new FormControl(null),
    email: new FormControl(null),
    password: new FormControl(null),
  });

  errMessage: string = '';

  constructor(private _authService: AuthService) { }

  resetPassword(data: FormGroup) {
    this._authService.resetPassword(data.value).subscribe({
      next: (res) =>{
         console.log(res);
      },
      error: (err) =>{
        this.errMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
