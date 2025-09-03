import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { SharedStatsService } from '../../core/services/shared-stats.service';

@Component({
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit, OnDestroy {
  language = 'en';
  subscriptionCookie!: Subscription;
  errorMessage!: string;

  constructor(private sharedStatsService:SharedStatsService, private router: Router) {}

  ngOnInit(): void {
    this.subscriptionCookie = this.sharedStatsService.getCookies().subscribe({
      next: (cookies) => {
        this.language = cookies['language']
      },
      error: (err) => (this.errorMessage = err),
    });
  }

  onBack(): void {
    this.router.navigate([this.sharedStatsService.getPreviousPage()]);
  }

  ngOnDestroy(): void {
    this.subscriptionCookie.unsubscribe();
  }
}
