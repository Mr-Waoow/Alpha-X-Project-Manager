import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { IProduct } from '../../../core/interfaces/iproduct';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'x-product',
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit, OnDestroy {
  title = 'detail of ';
  id!: number;
  product!: IProduct;
  subscription!: Subscription;
  errorMessage!: string;

  constructor(private route: ActivatedRoute, private dataService:DataService) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.subscription = this.dataService.getProducts().subscribe({
      next: (products) => {
        this.product = products.find((p) => p.id === this.id) as IProduct;
        this.title += this.product.name;
      },
      error: (err) => (this.errorMessage = err),
    });
    this.dataService.setPreviousPage('/products');
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
