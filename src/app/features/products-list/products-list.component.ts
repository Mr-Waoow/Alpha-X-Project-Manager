import { Component, HostListener, OnInit } from '@angular/core';
import { faList, faGrip } from '@fortawesome/free-solid-svg-icons';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit {
  faList = faList;
  faGrip = faGrip;
  isGridView = false;
  countriesProxy: any[] = [];
  dataCenterProxies: any[] = [];
  windowWidth = window.innerWidth;

  constructor(private dataService: DataService) {}
  ngOnInit(): void {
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
  }
  listView() {
    this.isGridView = false;
  }
}
