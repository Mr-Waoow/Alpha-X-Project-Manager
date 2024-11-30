import { Component, OnInit } from '@angular/core';
import { SharedStatesService } from '../../../../core/services/shared-states.service';
import { NgForm } from '@angular/forms';
import { CountriesService } from '../../../../shared/services/countries.service';
import { ICountry } from '../../../../shared/models/icountry';

@Component({
  selector: 'x-customer',
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css',
})
export class CustomerComponent implements OnInit {
  countries: ICountry[] = [];
  constructor(
    private sharedStatesService: SharedStatesService,
    private countriesService: CountriesService
  ) {}

  ngOnInit(): void {
    this.countriesService.getCountries().subscribe((countries: any[]) => {
      this.countries = countries;
    });
    this.sharedStatesService.setPreviousPage('/products');
  }

  onSubmit(_t11: NgForm) {
    throw new Error('Method not implemented.');
  }
}
