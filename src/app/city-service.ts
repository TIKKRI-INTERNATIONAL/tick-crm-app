import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './User';
import { LoginRequest } from './LoginRequest';
import { VerifyOTPRequest } from './VerifyOTPRequest';
@Injectable({
  providedIn: 'root',
})
export class CityService {
  private apiServerUrl = environment.apiBaseUrl;

  private router: Router = new Router;

  constructor(private http: HttpClient, public route: ActivatedRoute) { }

  public RegisterUser(user: User): Observable<User> {

    // console.log(user)http://84.247.181.131:8080/powerbank-2.7.18

    return this.http.post<User>(this.apiServerUrl + '/api/auth/register', user)


  }
  public UserLogin(user: LoginRequest): Observable<LoginRequest> {

    // console.log(user)http://84.247.181.131:8080/powerbank-2.7.18

    return this.http.post<User>(this.apiServerUrl + '/api/auth/login', user)


  }

  public VerfyOtp(user: VerifyOTPRequest): Observable<VerifyOTPRequest> {

    // console.log(user)http://84.247.181.131:8080/powerbank-2.7.18

    return this.http.post<VerifyOTPRequest>(this.apiServerUrl + '/api/auth/verify-otp', user)


  }


}
