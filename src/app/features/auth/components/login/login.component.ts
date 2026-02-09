import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router} from '@angular/router';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm = new FormGroup({
    email: new FormControl(null),
    password: new FormControl(null),
  });
  
  errMessage: string = '';
  accessToken:string='';
  constructor(private _authService: AuthService,private router:Router) { }

  onLogin(data: FormGroup) {
    this._authService.login(data.value).subscribe({
      next: (res) => {
         console.log(res);
         this.accessToken=res.data.accessToken;
         localStorage.setItem('accessToken',this.accessToken);
         this.router.navigate(['/Home']);
      },
      error: (err) => {
        this.errMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
