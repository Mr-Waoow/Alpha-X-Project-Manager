import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError } from 'rxjs';
import { ErrorService } from './error.service';

@Injectable({
  providedIn: 'root',
})
export class SharedStatesService {
  //Variables.
  private previousPage = '';

  private languagesSubject = new BehaviorSubject<any[]>([]);
  languages$ = this.languagesSubject.asObservable();

  private choosenLangSubject = new BehaviorSubject<string>('');
  choosenLang$ = this.choosenLangSubject.asObservable();

  private cookies = new BehaviorSubject<{ [key: string]: string }>({});
  cookieValue$ = this.cookies.asObservable();

  constructor(private errorService:ErrorService) {}


  //Setters and Getters.
  setLanguages(languages: any[]) {
    this.languagesSubject.next(languages);
  }

  getLanguages(): Observable<any[]> {
    return this.languages$.pipe(catchError(this.errorService.handleError));
  }

  setChoosenLang(lang: string) {
    this.choosenLangSubject.next(lang);
  }

  getChoosenLang(): Observable<string> {
    return this.choosenLang$.pipe(catchError(this.errorService.handleError));
  }

  setCookies(value: string, key: string) {
    const currentCookies = this.cookies.getValue();
    currentCookies[key] = value;
    this.cookies.next(currentCookies);
  }

  getCookies(): Observable<{ [key: string]: string }> {
    return this.cookieValue$.pipe(catchError(this.errorService.handleError));
  }

  setPreviousPage(Page: string) {
    this.previousPage = Page;
  }

  getPreviousPage(): string {
    return this.previousPage;
  }
}
