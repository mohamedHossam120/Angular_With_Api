import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { CartComponent } from './components/cart/cart.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/Auth/Login', pathMatch: 'full' },
  { path: 'Home', component: HomeComponent },
  { path: 'Auth/Login', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) },
  { path: 'Home/Products', component: ProductsComponent },
  { path: 'Home/Products', component: ProductsComponent },
  { path: 'Home/Cart', component: CartComponent },
  { path: 'About', component: AboutUsComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**', component: NotFoundComponent }
];

