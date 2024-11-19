import { Component, HostListener, OnInit } from '@angular/core';
import {
  faList,
  faGrip,
  faEyeSlash,
  faEye,
} from '@fortawesome/free-solid-svg-icons';
import { DataService } from '../../core/services/data.service';
import { CookieService } from 'ngx-cookie-service';
import { IProduct } from '../../core/interfaces/iproduct';

@Component({
  selector: 'x-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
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
    this.filteredProducts = this.performFilter(this.productsFilter)
  }
  products: IProduct[] = [
    {
      productId: 1,
      productName: 'Leaf Rake',
      productCode: 'GDN-0011',
      releaseDate: new Date('March 19, 2021'),
      description: 'Leaf rake with 48-inch wooden handle.',
      price: 19.95,
      starRating: 3.2,
      imageUrl: '/images/products/leaf_rake.png',
    },
    {
      productId: 2,
      productName: 'Garden Cart',
      productCode: 'GDN-0023',
      releaseDate: new Date('March 18, 2021'),
      description: '15 gallon capacity rolling garden cart',
      price: 32.99,
      starRating: 4.2,
      imageUrl: '/images/products/garden_cart.png',
    },
  ];
  filteredProducts: IProduct[] = [];
  windowWidth = window.innerWidth;

  constructor(
    private dataService: DataService,
    public cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.filteredProducts = this.products;
    if (this.cookieService.get('productsView')) {
      this.isGridView =
        this.cookieService.get('productsView') === 'cards' ? true : false;
    }
    if (this.cookieService.get('imagesState')) {
      this.isImgHidden =
        this.cookieService.get('imagesState') === 'hidden' ? true : false;
    }
    this.windowWidth = window.innerWidth;
    // this.dataService.getCountriesProxy().subscribe({
    //   next: (data: any[]) => {
    //     this.countriesProxy = data;
    //     this.dataCenterProxies = this.countriesProxy.filter((dataCenter) => {
    //       return dataCenter.isDataCenter;
    //     });
    //   },
    //   error: (error) =>
    //     console.error('Error fetching countries proxy data', error),
    // });
  }

  @HostListener('window:resize')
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
      return product.productName.toLocaleLowerCase().includes(filtedBy);
    });
  }
}
