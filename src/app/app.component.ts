import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CookieService } from 'ngx-cookie-service';
import { SharedStatesService } from './core/services/shared-states.service';

@Component({
  selector: 'x-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  //Variables.
  title = 'Alpha-X-Project-Manager';
  cookieValue!: string;

  //Constructor.
  constructor(
    public translateService: TranslateService,
    public cookieService: CookieService,
    private sharedStatesService: SharedStatesService
  ) {
    translateService.addLangs(['en', 'ar']);
  }

  //Lifecycle hook.
  ngOnInit(): void {
    try {
      this.sharedStatesService.setLanguages(this.translateService.getLangs());
      this.cookieValue = this.cookieService.get('language');
      this.sharedStatesService.getChoosenLang().subscribe({
        next: (lang) => {
          this.switchLang(lang);
          if (lang !== '') this.cookieValue = lang;
          this.sharedStatesService.setCookies(this.cookieValue, 'language');
        },
        error: (error) => console.error('Error in getting language', error),
      });
      if (this.cookieValue) {
        this.translateService.setDefaultLang(this.cookieValue);
        this.translateService.use(this.cookieValue);
        this.switchLang(this.cookieValue);
      } else {
        this.translateService.setDefaultLang('en');
        this.translateService.use('en');
        this.switchLang('en');
      }
    } catch (error) {
      console.error('Error in languges: ', error);
    }
  }

  //Switch language.
  switchLang(lang: string) {
    this.translateService.use(lang);
    this.setDirection(lang);
    this.loadCssFile(lang);
    this.cookieService.set('language', lang, 7);
  }

  //Set direction.
  setDirection(lang: string): void {
    const htmlTag = document.querySelector('html') as HTMLHtmlElement;
    if (lang === 'ar') {
      htmlTag.dir = 'rtl';
      htmlTag.lang = 'ar';
    } else {
      htmlTag.dir = 'ltr';
      htmlTag.lang = 'en';
    }
  }

  //Load CSS file.
  loadCssFile(lang: string): void {
    const headTag = document.querySelector('head') as HTMLHeadElement;
    const englishCss = headTag.querySelector(
      'link[href="englishBootstrap.css'
    ) as HTMLLinkElement;
    const arabicCss = headTag.querySelector(
      'link[href="arabicBootstrap.css'
    ) as HTMLLinkElement;
    if (lang === 'ar') {
      englishCss.disabled = true;
      arabicCss.disabled = false;
    } else {
      arabicCss.disabled = true;
      englishCss.disabled = false;
    }
  }
}
