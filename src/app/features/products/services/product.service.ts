import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { IProduct } from '../../../shared/models/iproduct';
import { ErrorService } from '../../../core/services/error.service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsUrl = '/assets/api/products/products.json';

  constructor(private http: HttpClient, private errorService: ErrorService) {}

  //Get Products Http services.
  getProducts(): Observable<IProduct[]> {
    return this.http
      .get<IProduct[]>(this.productsUrl)
      .pipe(catchError(this.errorService.handleError));
  }
}
