import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { SharedStatesService } from '../../../../core/services/shared-states.service';
import { IProduct } from '../../../../shared/models/iproduct';
import { ProductService } from '../../services/product.service';

@Component({
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  title = 'detail of ';
  id!: number;
  product!: IProduct;
  subscription!: Subscription;
  errorMessage!: string;

  constructor(
    private productService: ProductService,
    private sharedStatesService: SharedStatesService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.subscription = this.productService.getProducts().subscribe({
      next: (products) => {
        this.product = products.find((p) => p.id === this.id) as IProduct;
        this.title += this.product.name;
      },
      error: (err) => (this.errorMessage = err),
    });
    this.sharedStatesService.setPreviousPage('/products/list');
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
