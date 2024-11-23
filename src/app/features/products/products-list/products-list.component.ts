import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { faEyeSlash, faEye, faList, faGrip } from '@fortawesome/free-solid-svg-icons';
import { CookieService } from 'ngx-cookie-service';
import { Subscription } from 'rxjs';
import { IProduct } from '../../../core/interfaces/iproduct';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'x-products-list',
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit, OnDestroy {
  faEyeSlash = faEyeSlash;
  faEye = faEye;
  faList = faList;
  faGrip = faGrip;
  isImgHidden = false;
  title = 'Products List';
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
    private dataService: DataService,
    public cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.subscription = this.dataService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = this.products;
      },
      error: (err) => (this.errorMessage = err),
    });

    if (this.cookieService.get('productsView')) {
      this.isGridView =
        this.cookieService.get('productsView') === 'cards' ? true : false;
    }
    if (this.cookieService.get('imagesState')) {
      this.isImgHidden =
        this.cookieService.get('imagesState') === 'hidden' ? true : false;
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
    this.cookieService.set('productsView', 'cards', 7);
  }

  listView() {
    this.isGridView = false;
    this.cookieService.set('productsView', 'table', 7);
  }

  toggleImage(): void {
    this.isImgHidden = !this.isImgHidden;
    this.cookieService.set(
      'imagesState',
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
