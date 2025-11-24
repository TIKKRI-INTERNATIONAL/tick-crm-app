import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Otp } from './otp/otp';
import { Home } from './home/home';
import { Resendotp } from './resendotp/resendotp';

const routes: Routes = [
    { path: '', component: Login },
  { path: 'register', component: Register },
  { path: 'otp', component: Otp },
  { path: 'home', component: Home },
    { path: 'resendotp', component: Resendotp },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
