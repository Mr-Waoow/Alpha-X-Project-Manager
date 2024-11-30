import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ErrorService } from '../../core/services/error.service';
import { ICountry } from '../models/icountry';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {
  private apiUrl = 'assets/api/countries/country.json';

  constructor(private http: HttpClient, private errorService: ErrorService) {}

  getCountries(): Observable<ICountry[]> {
    return this.http
    .get<ICountry[]>(this.apiUrl)
    .pipe(catchError(this.errorService.handleError));
  }
}
