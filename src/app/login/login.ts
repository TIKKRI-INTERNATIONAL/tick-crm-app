import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CityService } from '../city-service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  selectedCountryCode: string = '+94';
  phoneNumber: string = '';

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

  onLogin() {
    if (this.phoneNumber) {
      const fullNumber = this.selectedCountryCode + this.phoneNumber;
      console.log('Logging in with:', fullNumber);
      // Add your login logic here
      // this.router.navigate(['/otp']);
      // alert("Logging in with: " + fullNumber);

      this.cityServices.UserLogin({
        phoneNumber: fullNumber,
      }).subscribe((response: any) => {
        console.log(response.message);
        if (response.message === "Error: User not found!") {
          this.errorMessage = "Error: User not found. Please register first.";
          // alert("Error: User not found. Please register first.");
          return;
        } else if (response.message === "Error: Failed to send OTP. Please try again.") {
          this.errorMessage = "Error: Failed to send OTP. Please try again.";
          // alert("Error: Invalid phone number. Please enter a valid number.");
          return;
        } else {
          console.log('User logged in successfully:', response);
          // localStorage.setItem('otpdetails', JSON.stringify(response));

          this.OtpNumberpas(response);
          this.router.navigate(['/otp']);
        }
      })
    }
  }

  public OtpNumberpas(response: any): void {
    try {
      if (localStorage.getItem("otpdetails") != null) {
        localStorage.removeItem("otpdetails");
        localStorage.clear();
      } else {
        localStorage.setItem('otpdetails', JSON.stringify(response));
      }
    } catch (error) {
      console.error('Error handling OTP details in localStorage:', error);
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
