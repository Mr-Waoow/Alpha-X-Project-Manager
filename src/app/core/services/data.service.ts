import { Injectable } from '@angular/core';
import { IProduct } from '../interfaces/iproduct';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  //Variables.
  private previousPage = '';

  private languagesSubject = new BehaviorSubject<any[]>([]);
  languages$ = this.languagesSubject.asObservable();

  private choosenLangSubject = new BehaviorSubject<string>('');
  choosenLang$ = this.choosenLangSubject.asObservable();

  private cookies = new BehaviorSubject<{ [key: string]: string }>({});
  cookieValue$ = this.cookies.asObservable();

  private productsUrl = 'api/products/products.json';

  constructor(private http: HttpClient) {}

  //Get Products Http services.
  getProducts(): Observable<IProduct[]> {
    return this.http
      .get<IProduct[]>(this.productsUrl)
      .pipe(catchError(this.handleError));
  }

  //Setters and Getters.
  setLanguages(languages: any[]) {
    this.languagesSubject.next(languages);
  }

  getLanguages(): Observable<any[]> {
    return this.languages$.pipe(catchError(this.handleError));
  }

  setChoosenLang(lang: string) {
    this.choosenLangSubject.next(lang);
  }

  getChoosenLang(): Observable<string> {
    return this.choosenLang$.pipe(catchError(this.handleError));
  }

  setCookies(value: string, key: string) {
    const currentCookies = this.cookies.getValue();
    currentCookies[key] = value;
    this.cookies.next(currentCookies);
  }

  getCookies(): Observable<{ [key: string]: string }> {
    return this.cookieValue$.pipe(catchError(this.handleError));
  }

  setPreviousPage(Page: string) {
    this.previousPage = Page;
  }

  getPreviousPage(): string {
    return this.previousPage;
  }


  //Error handler
  private handleError(err: HttpErrorResponse): Observable<never> {
    // in a real world app, we may send the server to some remote logging infrastructure
    // instead of just logging it to the console
    let errorMessage = '';
    if (err.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      errorMessage = `An error occurred: ${err.error.message}`;
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong,
      errorMessage = `Server returned code: ${err.status}, error message is: ${err.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
