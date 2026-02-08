import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
 regiaterForm = new FormGroup({
  first_name: new FormControl(null, [Validators.required]),
  last_name: new FormControl(null, [Validators.required]),
  email: new FormControl(null, [Validators.required, Validators.email]),
  password: new FormControl(null, [Validators.required]),
  role: new FormControl('Customer', [Validators.required]),
});

   errMessage: string = '';

 constructor(private _authService: AuthService) { }
  
  Register(data: FormGroup) {
    console.log(data.value);
    this._authService.registerUser(data.value).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        this.errMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
