import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Login } from './login/login';
import { Register } from './register/register';
import { Otp } from './otp/otp';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { CityService } from './city-service';
import { Home } from './home/home';
import { Resendotp } from './resendotp/resendotp';

@NgModule({
  declarations: [
    AppComponent,
    Login,
    Register,
    Otp,
    Home,
    Resendotp
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    CityService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
