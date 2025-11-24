import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { CityService } from '../city-service';

@Component({
  selector: 'app-otp',
  standalone: false,
  templateUrl: './otp.html',
  styleUrls: ['./otp.css'],
})
export class Otp implements OnInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otp: string[] = new Array(6).fill('');

  errorMessage: any;


  constructor(private router: Router, private cityServices: CityService) { }

  ngOnInit(): void {
    this.OtpMobilecheck();
  }


  onKeyUp(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    const isDigit = /^\d$/.test(event.key);

    if (isDigit && input.value) {
      if (index < this.otp.length - 1) {
        this.otpInputs.toArray()[index + 1].nativeElement.focus();
      }
    } else if (event.key === 'Backspace' && !input.value) {
      if (index > 0) {
        this.otpInputs.toArray()[index - 1].nativeElement.focus();
      }
    }
  }

  onVerify() {
    const enteredOtp = this.otp.join('');
    if (enteredOtp.length === 6) {
      console.log('Verifying OTP:', enteredOtp);
      // Add your OTP verification logic here


      this.cityServices.VerfyOtp({
        phoneNumber: JSON.parse(localStorage.getItem('otpdetails') as string).phoneNumber,
        otp: enteredOtp,
      }).subscribe((response: any) => {
        console.log(response.message);
        if (response.message === "Error: Invalid or expired OTP!") {
          this.errorMessage = "Error: Invalid or expired OTP!";
          return;
        } else {
          console.log('OTP verified successfully:', response);
          localStorage.setItem('logintotikwhatapp', JSON.stringify(response));
          this.router.navigate(['/home']);
        }
      });
      // this.router.navigate(['/home']);
    }
  }

  onResend() {
    this.cityServices.UserLogin({
      phoneNumber: JSON.parse(localStorage.getItem('otpdetails') as string).phoneNumber,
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



  public OtpMobilecheck(): void {
    try {

      // const logincheck = localStorage.getItem('logintokenBakal');
      // const storedItems = JSON.parse(logincheck as string);
      // console.log("my" + logincheck)
      // console.log("my" + storedItems.iduser)
      // let userObj = JSON.parse(logincheck);

      if (localStorage.getItem("otpdetails") == null) {
        this.router.navigate(['/login']);
      }
    } catch (error) {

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

}
