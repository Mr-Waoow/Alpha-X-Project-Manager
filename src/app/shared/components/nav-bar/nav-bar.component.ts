import { Component } from '@angular/core';
import { DataSharingService } from '../../../core/services/data-sharing.service';

@Component({
  selector: 'x-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent {
  translateGetLangs!: any[];
  _selectedLang!: string;
  get selectedLang(): string {
    return this._selectedLang;
  }
  set selectedLang(value: string) {
    this._selectedLang = value;
    this.sendLanguageToParent(value);
  }

  //Constructor.
  constructor(private dataSharingService: DataSharingService) {}
  //Lifecycle hook.

  ngOnInit(): void {
    this.dataSharingService.getLanguages().subscribe({
      next: (langs) => {
        this.translateGetLangs = langs;
      },
      error: (error) => console.error('Error in getting languages', error),
    });
    this.dataSharingService.getCookieValue().subscribe({
      next: (cookieValue) => {
      },
      error: (error) => console.error('Error in getting cookie value', error),
    });
  }
  //Send Language to parent.
  sendLanguageToParent(lang: string) {
    this.dataSharingService.setChoosenLang(lang);
  }
}
