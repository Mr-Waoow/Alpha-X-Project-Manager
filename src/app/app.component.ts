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

  //Constructor.
  constructor(
    private translateService: TranslateService,
    private cookieService: CookieService,
    private sharedStatesService: SharedStatesService
  ) {
    translateService.addLangs(['en', 'ar']);
  }

  //Lifecycle hook.
  ngOnInit(): void {
    try {
      this.sharedStatesService.setLanguages(this.translateService.getLangs());
      this.translateService.setDefaultLang('en');
      this.sharedStatesService.getChoosenLang().subscribe({
        next: (lang) => {
          if (lang === null || lang === undefined || lang === '') {
            if (this.cookieService.check('cashedLanguage'))
            lang = this.cookieService.get('cashedLanguage');
          else lang = 'en';
          }
          this.switchLang(lang);
        },
        error: (error) => console.error('Error in getting language', error),
      });
    } catch (error) {
      console.error('Error in languges: ', error);
    }
  }

  //Switch language.
  switchLang(lang: string) {
    this.sharedStatesService.setCookies(lang, 'language');
    this.translateService.use(lang);
    this.setDirection(lang);
    this.loadCssFile(lang);
    this.cookieService.set('cashedLanguage', lang, 7);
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
