import { Component, OnDestroy, OnInit } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Subscription } from 'rxjs';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'x-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit, OnDestroy {
  language = 'en';
  subscriptionCookie!: Subscription;
  errorMessage!: string;
  previousPage!:string;

  constructor(private dataService:DataService) {}

  ngOnInit(): void {
    this.previousPage = this.dataService.getPreviousPage();
    this.subscriptionCookie = this.dataService.getCookies().subscribe({
      next: (cookies) => {
        this.language = cookies['language']
      },
      error: (err) => (this.errorMessage = err),
    });
  }

  ngOnDestroy(): void {
    this.subscriptionCookie.unsubscribe();
  }
}
