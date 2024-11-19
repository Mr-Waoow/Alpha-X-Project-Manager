import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataSharingService {

  //Variables.
  private languagesSubject = new BehaviorSubject<any[]>([]);
  languages$ = this.languagesSubject.asObservable();

  private choosenLangSubject = new BehaviorSubject<string>('');
  choosenLang$ = this.choosenLangSubject.asObservable();

  private cookieValue = new BehaviorSubject<string>('');
  cookieValue$ = this.cookieValue.asObservable();

  //Constructor.
  constructor() {}

  //Setters and Getters.
  setLanguages(languages: any[]) {
    this.languagesSubject.next(languages);
  }

  getLanguages(): Observable<any[]> {
    return this.languages$;
  }

  setChoosenLang(lang: string) {
    this.choosenLangSubject.next(lang);
  }

  getChoosenLang(): Observable<string> {
    return this.choosenLang$;
  }

  setCookieValue(value: string) {
    this.cookieValue.next(value);
  }

  getCookieValue(): Observable<string> {
    return this.cookieValue$;
  }
}
