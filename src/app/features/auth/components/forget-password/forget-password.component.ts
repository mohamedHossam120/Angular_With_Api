import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss'
})
export class ForgetPasswordComponent {
  loginForm = new FormGroup({
     email: new FormControl(null),
   });

   errMessage: string = '';

 constructor(private _authService: AuthService,private router:Router) { }

  onLogin(data: FormGroup) {
    this._authService.forgetPassword(data.value).subscribe({
      next: (res) => {
        this.router.navigate(['/Auth/Reset_Password']);
       console.log(res);
      },
      error: (err) => {
        this.errMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
