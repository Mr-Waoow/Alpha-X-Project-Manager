import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { faEyeSlash, faEye, faList, faGrip } from '@fortawesome/free-solid-svg-icons';
import { CookieService } from 'ngx-cookie-service';
import { Subscription } from 'rxjs';
import { IProduct } from '../../../../shared/models/iproduct';
import { ProductService } from '../../services/product.service';
import { SharedStatesService } from '../../../../core/services/shared-states.service';

@Component({
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit, OnDestroy {
  faEyeSlash = faEyeSlash;
  faEye = faEye;
  faList = faList;
  faGrip = faGrip;
  isImgHidden = false;
  isGridView = false;
  private _productsFilter = '';
  get productsFilter(): string {
    return this._productsFilter;
  }
  set productsFilter(value: string) {
    this._productsFilter = value;
    this.filteredProducts = this.performFilter(this.productsFilter);
  }
  @HostListener('window:resize')
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  windowWidth = window.innerWidth;
  errorMessage = '';
  subscription!: Subscription;

  constructor(
    private productService: ProductService,
    private sharedStatesService: SharedStatesService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.sharedStatesService.setPreviousPage('/home');
    this.subscription = this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = this.products;
      },
      error: (err) => (this.errorMessage = err),
    });

    if (this.cookieService.get('cashedProductsView')) {
      this.isGridView =
        this.cookieService.get('cashedProductsView') === 'cards' ? true : false;
    }
    if (this.cookieService.get('cashedImagesState')) {
      this.isImgHidden =
        this.cookieService.get('cashedImagesState') === 'hidden' ? true : false;
    }
    this.windowWidth = window.innerWidth;
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  onResize() {
    this.windowWidth = window.innerWidth;
  }

  gridView() {
    this.isGridView = true;
    this.cookieService.set('cashedProductsView', 'cards', 7);
  }

  listView() {
    this.isGridView = false;
    this.cookieService.set('cashedProductsView', 'table', 7);
  }

  toggleImage(): void {
    this.isImgHidden = !this.isImgHidden;
    this.cookieService.set(
      'cashedImagesState',
      this.isImgHidden ? 'hidden' : 'visibile',
      7
    );
  }

  performFilter(filtedBy: string): IProduct[] {
    filtedBy = filtedBy.toLocaleLowerCase();
    return this.products.filter((product: IProduct) => {
      return product.name.toLocaleLowerCase().includes(filtedBy);
    });
  }

}
