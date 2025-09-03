import { Component, OnInit } from '@angular/core';
import { SharedStatsService } from '../../../../core/services/shared-stats.service';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { CountriesService } from '../../../../shared/services/countries.service';
import { ICountry } from '../../../../shared/models/icountry';
import { PersonalInformation } from '../../../auth/models/personal-information';

function ratingValidator(control: AbstractControl): { [key: string]: boolean } | null {
  if (control.value !== null && (isNaN(control.value) || control.value < 1 || control.value > 5)) {
    return { "rating": true };
  }
  return null;
}

@Component({
  selector: 'x-customer',
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css',
})
export class CustomerComponent implements OnInit {
  customerForm!: FormGroup;
  customer: PersonalInformation = new PersonalInformation();
  countries: ICountry[] = [];
  constructor(
    private sharedStatsService: SharedStatsService,
    private countriesService: CountriesService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.customerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      emailGroup: this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        confirmEmail: ['', Validators.required],
      }),
      phone: ['', Validators.pattern('[0]{1}[0-9]{3}[0-9]{3}[0-9]{4}')],
      notification: ['email', Validators.required],
      sendCatalog: false,
      addressType: ['home', Validators.required],
      streetAddress: ['', [Validators.required, Validators.maxLength(50)]],
      streetAddressLine2: ['', [Validators.maxLength(50)]],
      country: ['', [Validators.required]],
      city: ['', [Validators.required, Validators.maxLength(50)]],
      province: ['', [Validators.required]],
      postalCode: ['', [Validators.required, Validators.pattern('[0-9]{5}')]],
    });
    // this.customerForm = new FormGroup({
    //   firstName: new FormControl(''),
    //   lastName: new FormControl(''),
    //   email: new FormControl(''),
    //   phone: new FormControl(''),
    //   sendCatalog: new FormControl(true),
    //   streetAddress: new FormControl(''),
    //   streetAddressLine2: new FormControl(''),
    //   country: new FormControl(''),
    //   city: new FormControl(''),
    //   province: new FormControl(''),
    //   postalCode: new FormControl(''),
    // });
    this.countriesService.getCountries().subscribe((countries: any[]) => {
      this.countries = countries;
    });
    this.sharedStatsService.setPreviousPage('/products');
  }

  setNotification(notifyVia: string): void {
    const phoneControl = this.customerForm.get('phone');
    if (notifyVia === 'text') {
      phoneControl?.setValidators([
        Validators.required,
        Validators.pattern('[0]{1}[0-9]{3}[0-9]{3}[0-9]{4}'),
      ]);
    } else {
      phoneControl?.setValidators(
        Validators.pattern('[0]{1}[0-9]{3}[0-9]{3}[0-9]{4}')
      );
    }
    phoneControl?.updateValueAndValidity();
  }

  populateTestData() {
    this.customerForm.patchValue({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@test.com',
      phone: '01234567890',
      sendCatalog: false,
    });
  }

  clearFields() {
    this.customerForm.setValue({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      notification: '',
      sendCatalog: false,
      addressType: '',
      streetAddress: '',
      streetAddressLine2: '',
      country: '',
      city: '',
      province: '',
      postalCode: '',
    });
  }

  onSubmit() {
    throw new Error('Method not implemented.');
  }
}
