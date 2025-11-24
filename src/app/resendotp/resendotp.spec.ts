import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Resendotp } from './resendotp';

describe('Resendotp', () => {
  let component: Resendotp;
  let fixture: ComponentFixture<Resendotp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Resendotp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Resendotp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
