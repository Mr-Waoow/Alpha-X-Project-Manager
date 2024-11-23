import { Component } from '@angular/core';
import { SharedStatesService } from '../../services/shared-states.service';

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
  constructor(private sharedStatesService:SharedStatesService) {}
  //Lifecycle hook.

  ngOnInit(): void {
    this.sharedStatesService.getLanguages().subscribe({
      next: (langs) => {
        this.translateGetLangs = langs;
      },
      error: (error) => console.error('Error in getting languages', error),
    });
  }
  //Send Language to parent.
  sendLanguageToParent(lang: string) {
    this.sharedStatesService.setChoosenLang(lang);
  }
}
