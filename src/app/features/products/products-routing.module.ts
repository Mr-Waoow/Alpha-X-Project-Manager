import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { productDetailGuard } from '../../core/guards/product-detail.guard';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { ProductsComponent } from './products.component';
import { CustomerComponent } from './components/customer/customer.component';

const routes: Routes = [
  {
    path: 'products',
    component: ProductsComponent,
    children: [
      { path: '', component: ProductsListComponent },
      { path: 'sign-up-customer', component: CustomerComponent },
      {
        path: ':id',
        canActivate: [productDetailGuard],
        component: ProductDetailComponent,
      },
      { path: '**', component: ProductsListComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductsRoutingModule {}
