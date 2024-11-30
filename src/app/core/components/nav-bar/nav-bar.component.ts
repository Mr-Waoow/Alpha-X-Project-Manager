import { Component } from '@angular/core';
import { SharedStatesService } from '../../services/shared-states.service';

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
    this.sharedStatesService.setChoosenLang(value);
  }

  //Constructor.
  constructor(private sharedStatesService: SharedStatesService) {}
  //Lifecycle hook.

  ngOnInit(): void {
    this.sharedStatesService.getLanguages().subscribe({
      next: (langs) => {
        this.translateGetLangs = langs;
      },
      error: (error) => console.error('Error in getting languages', error),
    });
    this.sharedStatesService.getCookies().subscribe({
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
