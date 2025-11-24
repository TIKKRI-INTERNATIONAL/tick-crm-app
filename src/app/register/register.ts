import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CityService } from '../city-service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  selectedCountryCode: string = '+94';
  phoneNumber: string = '';
  email: string = '';
  password: string = '';

  countryCodes = [
    { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
    { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
    { code: '+1', country: 'USA/Canada', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+39', country: 'Italy', flag: '🇮🇹' },
    { code: '+34', country: 'Spain', flag: '🇪🇸' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+55', country: 'Brazil', flag: '🇧🇷' },
    { code: '+7', country: 'Russia', flag: '🇷🇺' },
    { code: '+82', country: 'South Korea', flag: '🇰🇷' },
    { code: '+52', country: 'Mexico', flag: '🇲🇽' },
    { code: '+27', country: 'South Africa', flag: '🇿🇦' },

  ];
  errorMessage: any;


  constructor(private router: Router, private cityServices: CityService) { }

  onRegister() {
    if (this.phoneNumber && this.email && this.password) {
      const fullNumber = this.selectedCountryCode + this.phoneNumber;
      console.log('Registering with:', fullNumber, this.email);
      // Add your registration logic here
      // this.router.navigate(['/otp']);

      this.cityServices.RegisterUser({

        phoneNumber: fullNumber,
        email: this.email,
        username: this.email,
        password: this.password,
        userType: 'CUSTOMER'
      }).subscribe((response: any) => {
        console.log(response.message);
        if (response.message === "Error: Username is already taken!") {
          this.errorMessage = "Error: Username is already taken!";
          return;
        } else if (response.message === "Error: Email is already in use!") {
          this.errorMessage = "Error: Email is already in use!";
          return;
        } else if(response.message === "Error: Phone number is already in use!"){
          this.errorMessage = "Error: Phone number is already in use!";
             return;
        } else {
          console.log('User registered successfully:', response);
          this.router.navigate(['/login']);
        }
      }, (error: any) => {
        console.error('Error registering user:', error);
      });
    }
  }

  goToLogin() {
    this.router.navigate(['/']);
  }
}
