import { Component } from '@angular/core';
import { SharedStatsService } from '../../services/shared-stats.service';

@Component({
  selector: 'x-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent {
  translateGetLangs!: any[];
  private _currentLang!: string;
  get currentLang(): string {
    return this._currentLang;
  }
  set currentLang(value: string) {
    this._currentLang = value;
  }
  private _selectedLang!: string;
  get selectedLang(): string {
    return this._selectedLang;
  }
  set selectedLang(value: string) {
    this._selectedLang = value;
    this.sharedStatsService.setChoosenLang(value);
  }

  //Constructor.
  constructor(private sharedStatsService: SharedStatsService) {}
  //Lifecycle hook.

  ngOnInit(): void {
    this.sharedStatsService.getLanguages().subscribe({
      next: (langs) => {
        this.translateGetLangs = langs;
      },
      error: (error) => console.error('Error in getting languages', error),
    });
    this.sharedStatsService.getCookies().subscribe({
      next: (lang) => {
        if (
          lang['language'] === null ||
          lang['language'] === undefined ||
          lang['language'] === ''
        ) {
          this.currentLang = 'en';
        } else {
          this.currentLang = lang['language'];
        }
      },
      error: (error) => console.error('Error in getting language', error),
    });
  }

  chossenLang(evt: any) {
    const parentElement = evt.target.parentElement as HTMLElement;
    const element = parentElement.getElementsByTagName(
      'input'
    )[0] as HTMLInputElement;
    this.selectedLang = element.value;
  }
}
