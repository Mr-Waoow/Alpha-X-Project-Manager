import { NgModule } from '@angular/core';

import { ProductsRoutingModule } from './products-routing.module';
import { ProductsComponent } from './products.component';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { SharedModule } from '../../shared/shared.module';
import { CoreModule } from '../../core/core.module';
import { CustomerComponent } from './components/customer/customer.component';


@NgModule({
  declarations: [
    ProductsComponent,
    ProductsListComponent,
    ProductDetailComponent,
    CustomerComponent
  ],
  imports: [
    SharedModule,
    ProductsRoutingModule,
    CoreModule
  ],
  exports: [ ]
})
export class ProductsModule { }
